/* ===================== the data layer =====================
   One place decides what a saved answer means, what a flashcard is,
   and how every number is counted. Screens ask this module; they do
   not keep counters of their own.

   Everything here is a plain function over the state it is handed,
   so the same code that runs in the app can be tested on its own.

   The rules it enforces:
   - reading a record never writes one
   - one attempt is one attempt, however many times an answer changes
   - coverage counts different questions, accuracy counts attempts,
     the latest answer is its own number, mastery needs real data
   - an id follows the question, never its position
   ========================================================== */
var STORE_VER = 2;

/* ---------- ids ---------- */
var QID = (function(){
  /* FNV-1a over the normalised stem: the same question always gets the
     same id, on every device and every start */
  function hash(str){
    var s = String(str == null ? "" : str), h = 2166136261;
    for(var i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h>>>0).toString(36);
  }
  function norm(s){
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[\u2018\u2019\u02bc]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/\s+/g, " ").trim();
  }
  /* histology and microbiology already carry content ids from earlier builds;
     their schemes are kept so no saved answer moves */
  function scheme(sid){ return sid === "histo" ? "histo" : sid === "micro" ? "micro" : sid; }
  function stableId(q, sid){
    var base = scheme(sid);
    /* the stem as written, not a normalised copy: histology and microbiology ids
       were built this way in earlier builds, and an id that changes would move
       his saved answers off their questions */
    if(sid === "histo") return base + "-" + (q.sweep ? "s-" : "b-") + hash(q.q);
    return base + "-" + hash(q.q);
  }
  /* ids that followed the position in the array - the ones that slide when
     a question is added or the bank is rebuilt */
  function isPositional(id){ return /^(anat|patho|physio|pharm)-\d+$/.test(String(id || "")); }
  /* assign ids to every bank in place, and say what was found */
  function assignAll(bank){
    var report = {subjects:{}, duplicates:[], missing:0};
    Object.keys(bank || {}).forEach(function(sid){
      var list = bank[sid] || [], used = {}, dup = 0, fixed = 0;
      list.forEach(function(q){
        /* histology and microbiology answers are already saved under the hash of
           the stem, so those two keep that scheme exactly; every other subject
           keeps an id the data itself provides, and otherwise gets the hash */
        var id = (sid === "histo" || sid === "micro") ? stableId(q, sid)
               : (q.id && !isPositional(q.id) ? q.id : stableId(q, sid));
        if(used[id]){
          /* the same stem twice in one subject: the later one gets a suffix so
             the two never share progress */
          dup++; var k = 2, cand = id + "-" + k;
          while(used[cand]){ k++; cand = id + "-" + k; }
          id = cand;
          report.duplicates.push({subject:sid, id:id, stem:String(q.q||"").slice(0,60)});
        }
        used[id] = 1;
        if(q.id !== id) fixed++;
        q.id = id;
      });
      if(!list.length) report.missing++;
      report.subjects[sid] = {count:list.length, reassigned:fixed, duplicates:dup};
    });
    return report;
  }
  return {hash:hash, norm:norm, stableId:stableId, isPositional:isPositional, assignAll:assignAll};
})();

/* ---------- the shape of a saved state ---------- */
var STORE_DEFAULTS = {
  schema: STORE_VER,
  streak:0, lastDay:null, days:{}, stats:{}, seenQ:{}, wrong:{}, fixed:{},
  cards:{}, notesRead:{}, fav:{}, flagged:{}, runs:{}, written:{}, written2:{},
  sound:true, theme:"light", goal:20, history:[], pomo:25,
  lastQ:null, lastTopic:null, best:0, studyMs:{}, muted:false, ach:{},
  readPos:{}, pracRuns:[], attempts:[], quiz:null, xp:0, meta:{}
};

var STORE = (function(){
  function num(v, d){ return (typeof v === "number" && isFinite(v)) ? v : (d || 0); }
  function obj(v){ return v && typeof v === "object" && !Array.isArray(v) ? v : null; }
  function arr(v){ return Array.isArray(v) ? v : null; }
  function clone(o){ return JSON.parse(JSON.stringify(o)); }

  function defaults(){
    var d = clone(STORE_DEFAULTS);
    d.meta = {createdAt: Date.now(), updatedAt: Date.now()};
    return d;
  }

  /* ---------- validation ----------
     Every stored record is checked before it is used. A record that cannot be
     read is kept aside (counted, never silently treated as zero) and the rest
     of the state is left alone. */
  function sanitize(raw){
    var rep = {repaired:0, dropped:0, buckets:{}};
    var st = Object.assign(defaults(), obj(raw) || {});
    /* the schema belongs to the save, not to the build: a save written by an
       older version must keep its own number or the migration never runs */
    st.schema = Math.max(1, Math.floor(num((obj(raw) || {}).schema, 1)));
    var bump = function(k, n){ rep.buckets[k] = (rep.buckets[k] || 0) + (n || 1); };

    /* answers: {n, ok, c, lt} - n attempts, ok correct attempts, c the latest */
    var sq = {};
    Object.keys(obj(st.seenQ) || {}).forEach(function(id){
      var r = st.seenQ[id];
      if(r === true){ sq[id] = {n:1, ok:0, c:0, lt:0, u:1}; rep.repaired++; return; }
      if(typeof r === "number"){ sq[id] = {n:Math.max(1, r|0), ok:0, c:0, lt:0, u:Math.max(1, r|0)}; rep.repaired++; return; }
      r = obj(r);
      if(!r){ rep.dropped++; bump("seenQ"); return; }
      var n = Math.max(0, Math.floor(num(r.n, 0)));
      if(!n && r.c !== undefined) n = 1;
      if(!n){ rep.dropped++; bump("seenQ"); return; }
      /* an old record stored the attempt count and the latest answer, but not
         how many of those attempts were right. Those attempts stay unknown, so
         accuracy is computed only over the attempts that were actually recorded
         rather than inventing a number for them. */
      var ok, unknown;
      if(r.ok === undefined || r.ok === null){
        ok = r.c ? 1 : 0;
        unknown = Math.max(num(r.u, 0), n - 1);
        rep.repaired++;
      } else {
        ok = Math.max(0, Math.min(n, Math.floor(num(r.ok, 0))));
        unknown = Math.max(0, Math.min(n, Math.floor(num(r.u, 0))));
      }
      sq[id] = {n:n, ok:ok, c:(r.c ? 1 : 0), lt:num(r.lt, 0), u:unknown};
    });
    st.seenQ = sq;

    /* mistakes */
    var sw = {};
    Object.keys(obj(st.wrong) || {}).forEach(function(id){
      var w = obj(st.wrong[id]);
      if(!w){ rep.dropped++; bump("wrong"); return; }
      sw[id] = {
        t:num(w.t, 0), s:w.s || "", sec:w.sec || "", pick:(w.pick === null || w.pick === undefined) ? null : (w.pick|0),
        page:w.page || "", n:Math.max(1, Math.floor(num(w.n, 1))), first:num(w.first, num(w.t, 0)),
        lastOk:num(w.lastOk, 0), resolved:!!w.resolved
      };
    });
    st.wrong = sw;

    /* cards */
    var sc = {};
    Object.keys(obj(st.cards) || {}).forEach(function(id){
      var c = obj(st.cards[id]);
      if(!c){ rep.dropped++; bump("cards"); return; }
      var rec = {box:Math.max(0, Math.min(5, Math.floor(num(c.box, 0)))), due:num(c.due, 0),
                 n:Math.max(0, Math.floor(num(c.n, 0))), lapses:Math.max(0, Math.floor(num(c.lapses, 0))),
                 last:num(c.last, 0), hist:arr(c.hist) ? c.hist.slice(-40) : []};
      /* a card record with no review in it is not a reviewed card */
      if(!rec.n){ rep.dropped++; bump("cardsEmpty"); return; }
      sc[id] = rec;
    });
    st.cards = sc;

    /* per-day activity and study time */
    var sd = {};
    Object.keys(obj(st.days) || {}).forEach(function(k){
      var v = num(st.days[k], 0);
      if(v > 0) sd[k] = v;
    });
    st.days = sd;
    var sm = {};
    Object.keys(obj(st.studyMs) || {}).forEach(function(k){
      var v = num(st.studyMs[k], 0);
      if(v > 0) sm[k] = v;
    });
    st.studyMs = sm;

    /* simple maps */
    ["fav","notesRead","flagged","ach","readPos","runs","written","written2","fixed","stats"].forEach(function(k){
      if(!obj(st[k])) st[k] = {};
    });
    ["history","pracRuns","attempts"].forEach(function(k){
      if(!arr(st[k])) st[k] = [];
    });

    /* attempt log: keep the shape, drop what cannot be read, keep it small */
    st.attempts = st.attempts.filter(function(a){
      return a && typeof a === "object" && a.q && typeof a.ok !== "undefined";
    }).slice(-1500);

    /* numbers that must never be negative or NaN */
    ["streak","best","goal","pomo","xp"].forEach(function(k){ st[k] = Math.max(0, num(st[k], STORE_DEFAULTS[k] || 0)); });
    st.goal = st.goal || 20;
    if(!obj(st.meta)) st.meta = {createdAt:Date.now(), updatedAt:Date.now()};
    if(!st.lastDay) st.lastDay = null;
    return {state:st, report:rep};
  }

  /* ---------- migrations ----------
     Each step runs once, in order, and says what it changed. Nothing is
     deleted: an id that no longer exists goes to the quarantine map, so a
     later question set can bring it back. */
  var MIGRATIONS = {
    /* v1 -> v2: ids that followed the array position become ids that follow
       the question, and the old answer records get an explicit shape */
    "1-2": function(st, ctx){
      var bank = (ctx && ctx.bank) || {};
      var moved = 0, kept = 0;
      var remap = {};
      Object.keys(bank).forEach(function(sid){
        (bank[sid] || []).forEach(function(q, i){
          var old = sid + "-" + i;
          if(q.id && q.id !== old) remap[old] = q.id;
        });
      });
      var rekey = function(map){
        var out = {};
        Object.keys(map || {}).forEach(function(id){
          var to = remap[id] || id;
          if(to !== id) moved++;
          if(out[to] === undefined) out[to] = map[id];
          else kept++;
        });
        return out;
      };
      st.seenQ = rekey(st.seenQ);
      st.wrong = rekey(st.wrong);
      st.fav = rekey(st.fav);
      st.fixed = rekey(st.fixed);
      st.attempts = (st.attempts || []).map(function(a){
        if(a && remap[a.q]) a.q = remap[a.q];
        return a;
      });
      /* a session he is in the middle of, and the place he stopped at in each
         set, are answers too: their ids move with the questions */
      if(st.quiz && Array.isArray(st.quiz.ids)){
        st.quiz.ids = st.quiz.ids.map(function(id){ return remap[id] || id; });
        var done = {};
        Object.keys(st.quiz.done || {}).forEach(function(id){ done[remap[id] || id] = st.quiz.done[id]; });
        st.quiz.done = done;
      }
      Object.keys(st.runs || {}).forEach(function(k){
        var r = st.runs[k];
        if(r && Array.isArray(r.ids)) r.ids = r.ids.map(function(id){ return remap[id] || id; });
        if(r && r.done){
          var d2 = {};
          Object.keys(r.done).forEach(function(id){ d2[remap[id] || id] = r.done[id]; });
          r.done = d2;
        }
      });
      if(st.lastQ && remap[st.lastQ]) st.lastQ = remap[st.lastQ];
      if(st.parked){
        var pk = {};
        Object.keys(st.parked).forEach(function(id){ pk[remap[id] || id] = st.parked[id]; });
        st.parked = pk;
      }
      st._mig = {from:"1-2", moved:moved, at:Date.now()};
      return {moved:moved};
    }
  };

  function migrate(st, ctx){
    var from = Math.max(1, Math.floor(num(st.schema, 1)));
    var log = [];
    for(var v = from; v < STORE_VER; v++){
      var key = v + "-" + (v + 1), fn = MIGRATIONS[key];
      /* the id migration needs the questions in hand; until they are loaded it
         waits, and the schema stays where it was so nothing is half-done */
      if(key === "1-2" && !(ctx && ctx.bank)) return log;
      if(fn){ try{ log.push({step:key, result:fn(st, ctx || {})}); }catch(e){ log.push({step:key, error:String(e && e.message || e)}); } }
      st.schema = v + 1;
    }
    st.schema = STORE_VER;
    if(log.length) st._migLog = (st._migLog || []).concat(log).slice(-10);
    return log;
  }

  /* ---------- reading and writing ---------- */
  function parse(raw){
    if(!raw) return {state:null, error:null};
    try{ return {state:JSON.parse(raw), error:null}; }
    catch(e){ return {state:null, error:"unreadable"}; }
  }

  /* load: never throw away what could not be read - it is copied to its own
     key first, so a corrupted save can still be recovered by hand */
  function load(key, ctx){
    var get = (ctx && ctx.get) || function(k){ return localStorage.getItem(k); };
    var set = (ctx && ctx.set) || function(k, v){ localStorage.setItem(k, v); };
    var raw = null;
    try{ raw = get(key); }catch(e){ raw = null; }
    var p = parse(raw);
    if(raw && p.error){
      try{ set(key + ".corrupt." + Date.now(), raw); }catch(e){}
    }
    var st = p.state ? p.state : defaults();
    var s = sanitize(st);
    migrate(s.state, ctx || {});
    s.state.meta = s.state.meta || {};
    s.state.meta.loadedAt = Date.now();
    return {state:s.state, report:s.report, recovered:!!p.error};
  }

  function save(key, st, ctx){
    var set = (ctx && ctx.set) || function(k, v){ localStorage.setItem(k, v); };
    st.meta = st.meta || {};
    st.meta.updatedAt = Date.now();
    st.savedAt = Date.now();
    try{ set(key, JSON.stringify(st)); return true; }
    catch(e){ return false; }
  }

  /* ---------- answers ----------
     One attempt: the question, what he picked, whether it was right, when,
     and which session. The latest answer is a separate fact from the count. */
  function recordAttempt(st, q, pick, ok, ctx){
    if(!q || !q.id) return null;
    ctx = ctx || {};
    var now = ctx.now || Date.now();
    var r = st.seenQ[q.id] || {n:0, ok:0, c:0, lt:0, u:0};
    r.n += 1;
    if(ok) r.ok += 1;
    r.c = ok ? 1 : 0;
    r.lt = now;
    st.seenQ[q.id] = r;
    st.attempts = st.attempts || [];
    st.attempts.push({q:q.id, p:(pick === null || pick === undefined) ? null : pick, ok:ok?1:0, t:now, sid:ctx.sid || "", m:ctx.mode || "practice"});
    if(st.attempts.length > 1500) st.attempts = st.attempts.slice(-1500);
    var day = ctx.day || dayKey(now);
    st.days[day] = (st.days[day] || 0) + 1;
    if(ok){
      var w = st.wrong && st.wrong[q.id];
      if(w){ w.resolved = true; w.lastOk = now; }
      st.fixed = st.fixed || {};
      st.fixed[q.id] = {t:now, n:(w && w.n) || 1};
    } else {
      var pw = (st.wrong && st.wrong[q.id]) || {};
      st.wrong = st.wrong || {};
      st.wrong[q.id] = {
        t:now, s:q.s || pw.s || "", sec:(pw.sec || ctx.sec || ""), pick:(pick === null || pick === undefined) ? null : pick,
        page:pw.page || ctx.page || "", n:(pw.n || 0) + 1, first:pw.first || now,
        lastOk:pw.lastOk || 0, resolved:false
      };
    }
    return st.seenQ[q.id];
  }

  /* the answer changed before the set was submitted: the attempt already
     happened, so its count does not move - only what he ended up choosing */
  function reviseAttempt(st, q, pick, ok, ctx){
    if(!q || !q.id) return null;
    ctx = ctx || {};
    var r = st.seenQ[q.id];
    if(!r){ return recordAttempt(st, q, pick, ok, ctx); }
    var wasOk = !!r.c;
    if(wasOk && !ok){ r.ok = Math.max(0, r.ok - 1); }
    if(!wasOk && ok){ r.ok = Math.min(r.n, r.ok + 1); }
    r.c = ok ? 1 : 0;
    r.lt = ctx.now || Date.now();
    if(ok){
      var w = st.wrong && st.wrong[q.id];
      if(w){ w.resolved = true; w.lastOk = r.lt; }
      st.fixed = st.fixed || {};
      st.fixed[q.id] = {t:r.lt, n:(w && w.n) || 1};
    } else {
      var pw = (st.wrong && st.wrong[q.id]) || {};
      st.wrong = st.wrong || {};
      /* changing his mind inside an exam is not a second miss: it is the same
         question, and the record keeps the count it already had */
      st.wrong[q.id] = {t:r.lt, s:q.s || pw.s || "", sec:pw.sec || "", pick:(pick === null || pick === undefined) ? null : pick,
                        page:pw.page || "", n:pw.n || 1, first:pw.first || r.lt, lastOk:pw.lastOk || 0, resolved:false};
    }
    return r;
  }

  /* ---------- derived counters ----------
     The per-subject counters are rebuilt from the answers that still exist,
     so a stored count can never disagree with the bank. */
  function recomputeStats(st, bank){
    var fresh = {};
    Object.keys(bank || {}).forEach(function(sid){
      var seen = 0, latest = 0;
      (bank[sid] || []).forEach(function(q){
        var r = st.seenQ[q.id];
        if(!r) return;
        seen++;
        if(r.c) latest++;
      });
      fresh[sid] = {seen:seen, correct:latest};
    });
    st.stats = fresh;
    return fresh;
  }

  /* ---------- flashcards ----------
     Reading a card's state is a question, not a change: peek never writes.
     A record exists only after a real review. */
  var CARD0 = {box:0, due:0, n:0, lapses:0, last:0, hist:[]};
  function peekCard(st, id){
    var c = st.cards && st.cards[id];
    if(!c) return Object.assign({}, CARD0);
    return c;
  }
  /* a card is reviewed when a review is recorded on it, not when it is looked at */
  function reviewedCards(st){
    var n = 0;
    Object.keys(st.cards || {}).forEach(function(k){ if((st.cards[k] || {}).n > 0) n++; });
    return n;
  }
  function ensureCard(st, id){
    if(!st.cards) st.cards = {};
    if(!st.cards[id]) st.cards[id] = {box:0, due:0, n:0, lapses:0, last:0, hist:[]};
    return st.cards[id];
  }

  /* ---------- merging two saved states (backup restore, two devices) ---------- */
  function mergeInto(target, incoming){
    var out = Object.assign(defaults(), target || {});
    var src = obj(incoming) || {};
    /* answers: the record with more attempts wins, and it never loses its ok count */
    Object.keys(obj(src.seenQ) || {}).forEach(function(id){
      var a = out.seenQ[id], b = src.seenQ[id];
      if(!a){ out.seenQ[id] = b; return; }
      var pick = (b.n || 0) > (a.n || 0) ? b : a;
      out.seenQ[id] = {n:Math.max(a.n||0, b.n||0), ok:Math.max(a.ok||0, b.ok||0),
                       c:pick.c, lt:Math.max(a.lt||0, b.lt||0), u:Math.max(a.u||0, b.u||0)};
    });
    /* mistakes: keep the higher count and the later attempt */
    Object.keys(obj(src.wrong) || {}).forEach(function(id){
      var a = out.wrong[id], b = src.wrong[id];
      if(!a){ out.wrong[id] = b; return; }
      out.wrong[id] = {t:Math.max(a.t||0,b.t||0), s:b.s||a.s, sec:b.sec||a.sec,
                       pick:(b.t||0) >= (a.t||0) ? b.pick : a.pick, page:b.page||a.page,
                       n:Math.max(a.n||1,b.n||1), first:Math.min(a.first||a.t||0, b.first||b.t||0),
                       lastOk:Math.max(a.lastOk||0,b.lastOk||0),
                       resolved:!!(a.resolved && b.resolved)};
    });
    Object.keys(obj(src.cards) || {}).forEach(function(id){
      var a = out.cards[id], b = src.cards[id];
      if(!a){ out.cards[id] = b; return; }
      out.cards[id] = (b.n||0) > (a.n||0) ? b : a;
    });
    ["fav","notesRead","ach","readPos","fixed","written","written2"].forEach(function(k){
      out[k] = Object.assign({}, obj(out[k]) || {}, obj(src[k]) || {});
    });
    Object.keys(obj(src.days) || {}).forEach(function(k){ out.days[k] = Math.max(num(out.days[k],0), num(src.days[k],0)); });
    Object.keys(obj(src.studyMs) || {}).forEach(function(k){ out.studyMs[k] = Math.max(num(out.studyMs[k],0), num(src.studyMs[k],0)); });
    /* the attempt log is a log: same question, same moment, same answer = one row */
    var seen = {}, merged = [];
    (arr(out.attempts) || []).concat(arr(src.attempts) || []).forEach(function(a){
      if(!a || !a.q) return;
      var k = a.q + "|" + a.t + "|" + a.p;
      if(seen[k]) return;
      seen[k] = 1; merged.push(a);
    });
    merged.sort(function(x,y){ return (x.t||0)-(y.t||0); });
    out.attempts = merged.slice(-1500);
    var hist = (arr(out.history)||[]).concat(arr(src.history)||[]);
    var hk = {}, hout = [];
    hist.forEach(function(h){ if(!h || !h.t) return; var k = h.t + "|" + (h.title||""); if(hk[k]) return; hk[k]=1; hout.push(h); });
    hout.sort(function(x,y){ return (y.t||0)-(x.t||0); });
    out.history = hout.slice(0, 60);
    out.streak = Math.max(num(out.streak,0), num(src.streak,0));
    out.best = Math.max(num(out.best,0), num(src.best,0));
    out.xp = Math.max(num(out.xp,0), num(src.xp,0));
    if(!out.quiz && src.quiz) out.quiz = src.quiz;
    if(!out.lastQ && src.lastQ) out.lastQ = src.lastQ;
    if(!out.lastTopic && src.lastTopic) out.lastTopic = src.lastTopic;
    return out;
  }

  function dayKey(now){
    var d = new Date(now || Date.now());
    return d.getFullYear() + "-" + (d.getMonth()+1) + "-" + d.getDate();
  }

  return {
    VER: STORE_VER, DEFAULTS: STORE_DEFAULTS,
    defaults:defaults, sanitize:sanitize, migrate:migrate, load:load, save:save,
    recordAttempt:recordAttempt, reviseAttempt:reviseAttempt, recomputeStats:recomputeStats,
    peekCard:peekCard, ensureCard:ensureCard, reviewedCards:reviewedCards, mergeInto:mergeInto, dayKey:dayKey,
    clone:clone, num:num
  };
})();

/* ---------- the numbers ----------
   Five independent measures, computed in one place:
     coverage      different questions attempted / questions available
     attempts      correct attempts / attempts
     latest        questions whose last answer was right / questions attempted
     mastery       a topic state that needs enough attempts and enough coverage
   No screen is allowed to invent its own version of these. */
var AN = (function(){
  function live(list){ return (list || []).filter(function(q){ return q && !q.sweep; }); }
  function rec(st, id){ return (st.seenQ && st.seenQ[id]) || null; }
  function knownAttempts(r){ return Math.max(0, (r.n || 0) - (r.u || 0)); }

  function scan(st, questions){
    var out = {total:0, uniq:0, attempts:0, known:0, correct:0, latestOk:0, missed:0};
    live(questions).forEach(function(q){
      out.total++;
      var r = rec(st, q.id);
      if(!r) return;
      out.uniq++;
      out.attempts += r.n || 0;
      out.known += knownAttempts(r);
      out.correct += r.ok || 0;
      if(r.c) out.latestOk++; else out.missed++;
    });
    out.coverage = out.total ? Math.round(out.uniq / out.total * 100) : 0;
    out.attemptAcc = out.known ? Math.round(out.correct / out.known * 100) : 0;
    out.latestAcc = out.uniq ? Math.round(out.latestOk / out.uniq * 100) : 0;
    return out;
  }

  /* a topic needs data before it is called anything */
  function stateOf(x){
    if(!x.uniq) return "new";
    if(x.uniq < 3 || x.known < 3) return "starting";
    if(x.latestAcc < 55 && x.missed >= 2) return "revision";
    if(x.attemptAcc < 60) return "weak";
    if(x.coverage >= 90 && x.attemptAcc >= 85 && x.uniq >= 5) return "mastered";
    if(x.attemptAcc >= 80 && x.coverage >= 60) return "strong";
    return "progress";
  }

  function subjects(st, list){
    return (list || []).map(function(s){
      var x = scan(st, s.bank);
      x.id = s.id; x.name = s.name; x.en = s.en || s.name;
      x.state = stateOf(x);
      return x;
    }).filter(function(x){ return x.total > 0; });
  }

  function topics(st, questions, topicsMap){
    var by = {};
    live(questions).forEach(function(q){
      var k = q.t || "other";
      if(!by[k]) by[k] = {id:k, name:((topicsMap || {})[k] || {}).t || k, subject:q.s || "", total:0, uniq:0, attempts:0, known:0, correct:0, latestOk:0, missed:0};
      by[k].total++;
      var r = rec(st, q.id);
      if(!r) return;
      by[k].uniq++;
      by[k].attempts += r.n || 0;
      by[k].known += knownAttempts(r);
      by[k].correct += r.ok || 0;
      if(r.c) by[k].latestOk++; else by[k].missed++;
    });
    return Object.keys(by).map(function(k){
      var x = by[k];
      x.coverage = x.total ? Math.round(x.uniq / x.total * 100) : 0;
      x.attemptAcc = x.known ? Math.round(x.correct / x.known * 100) : 0;
      x.latestAcc = x.uniq ? Math.round(x.latestOk / x.uniq * 100) : 0;
      x.state = stateOf(x);
      return x;
    });
  }

  function overall(st, questions){
    var x = scan(st, questions);
    x.state = stateOf(x);
    return x;
  }

  /* a week of activity, oldest first */
  function week(st, n){
    var out = [], len = n || 7, now = new Date();
    for(var i = len - 1; i >= 0; i--){
      var d = new Date(now.getTime()); d.setDate(d.getDate() - i);
      var k = d.getFullYear() + "-" + (d.getMonth()+1) + "-" + d.getDate();
      out.push({k:k, label:["أحد","اثن","ثلا","أرب","خمي","جمع","سبت"][d.getDay()], n:(st.days && st.days[k]) || 0});
    }
    return out;
  }

  /* mistakes: open, resolved, and how often each caught him */
  function mistakes(st, lookup){
    var rows = [];
    Object.keys(st.wrong || {}).forEach(function(id){
      var w = st.wrong[id], q = (lookup || {})[id];
      if(!q) return;
      rows.push({id:id, q:q, m:w, open:!w.resolved, times:(w.n || 1), last:w.t || 0, lastOk:w.lastOk || 0});
    });
    rows.sort(function(a,b){ return (b.times - a.times) || (b.last - a.last); });
    return rows;
  }

  /* a stored answer whose question no longer exists is not counted, but it is
     not thrown away either: the caller keeps it in the quarantine map */
  function orphans(st, lookup){
    var out = [];
    Object.keys(st.seenQ || {}).forEach(function(id){ if(!(lookup || {})[id]) out.push(id); });
    return out;
  }

  return {scan:scan, stateOf:stateOf, subjects:subjects, topics:topics, overall:overall, week:week,
          mistakes:mistakes, orphans:orphans, knownAttempts:knownAttempts};
})();

/* ===================== منصة الرينال — core ===================== */
const CFG = {
  googleClientId: "",            /* اختياري: Client ID من Google Cloud لو حبيت تضيف الدخول بجوجل */
  supabaseUrl: "https://rdmzjpnemahwkupvzfco.supabase.co",   /* مشروع Abdullah */
  supabaseAnon: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkbXpqcG5lbWFod2t1cHZ6ZmNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyODY1MTgsImV4cCI6MjExMzg2MjUxOH0.-ISw6nKtKSXzThdc-g1rT8Iczd-pZMoJK4BzjnBbHBU",   /* anon public key */
  siteName: "Mind Palace",
  version: "1.0"
};
const LSKEY = "renalPlatform.v1";
/* ------------------------------------------------------------------
   Data access sits behind this one object. Today it is device-local
   storage. To move accounts and progress to a server later, implement
   the same five methods against that provider and swap DATASTORE —
   nothing else in the app reads storage directly.
   ------------------------------------------------------------------ */
const DATASTORE = {
  name: "local",
  getState(key){ try{ return localStorage.getItem(key); }catch(e){ return null; } },
  setState(key,val){ try{ localStorage.setItem(key,val); return true; }catch(e){ return false; } },
  getUser(){ try{ return JSON.parse(localStorage.getItem("renalPlatform.user")||"null"); }catch(e){ return null; } },
  setUser(u){ try{ localStorage.setItem("renalPlatform.user", JSON.stringify(u)); return true; }catch(e){ return false; } },
  clearUser(){ try{ localStorage.removeItem("renalPlatform.user"); }catch(e){} }
};
/* ------------------------------------------------------------------
   Accounts + sync. Leave supabaseUrl / supabaseAnon empty and the app
   stays a pure guest build on localStorage. Fill them in and the same
   DATASTORE keys are backed by the student's own row in Postgres.
   ------------------------------------------------------------------ */
const SBSESSION = "renalPlatform.session";
const SB = {
  keyOk(){
    const k = String(CFG.supabaseAnon || "");
    if(!k) return false;
    if(k.indexOf("sb_secret_") === 0) return false;          /* never a secret key */
    try{ const p = JSON.parse(atob((k.split(".")[1] || ""))); if(p && p.role === "service_role") return false; }catch(e){}
    return true;
  },
  /* accounts are off: no sync, no sign-in surface. Code kept, unwired. */
  on(){ return false; },
  url(p){ return String(CFG.supabaseUrl).replace(/\/+$/,"") + p; },
  headers(tok, extra){
    const h = {"apikey": CFG.supabaseAnon, "Content-Type": "application/json"};
    if(tok) h.Authorization = "Bearer " + tok;
    if(extra) Object.keys(extra).forEach(function(k){ h[k] = extra[k]; });
    return h;
  },
  async req(method, path, body, tok, extra){
    const r = await fetch(SB.url(path), {method: method, headers: SB.headers(tok, extra), body: body ? JSON.stringify(body) : undefined});
    let j = null; try{ j = await r.json(); }catch(e){}
    if(!r.ok){ throw new Error((j && (j.error_description || j.msg || j.message || j.error)) || ("HTTP " + r.status)); }
    return j;
  },
  post(p,b,t,x){ return SB.req("POST", p, b, t, x); },
  get(p,t){ return SB.req("GET", p, null, t); }
};
function sbSession(){ try{ return JSON.parse(localStorage.getItem(SBSESSION) || "null"); }catch(e){ return null; } }
function sbSetSession(s){ try{ s ? localStorage.setItem(SBSESSION, JSON.stringify(s)) : localStorage.removeItem(SBSESSION); }catch(e){} }
function sbUserFrom(u){ return {sub:u.id, email:u.email, name:((u.user_metadata||{}).display_name) || (u.email||"").split("@")[0], guest:false, provider:"password"}; }

/* the five auth calls the client makes */
function sbSignUp(email, pass){ return SB.post("/auth/v1/signup", {email:email, password:pass}); }
async function sbSignIn(email, pass){ const j = await SB.post("/auth/v1/token?grant_type=password", {email:email, password:pass}); await sbAdopt(j); return j; }
function sbMagic(email){ return SB.post("/auth/v1/otp", {email:email, create_user:true}); }
function sbSignOutCall(tok){ return SB.post("/auth/v1/logout", {}, tok); }
async function sbRefresh(rt){ const j = await SB.post("/auth/v1/token?grant_type=refresh_token", {refresh_token:rt}); sbSetSession({access_token:j.access_token, refresh_token:j.refresh_token, expires_at: Date.now()+((j.expires_in||3600)*1000)}); return j; }

async function sbAdopt(j){
  const guestRaw = DATASTORE.getState(LSKEY + ".guest");
  sbSetSession({access_token:j.access_token, refresh_token:j.refresh_token, expires_at: Date.now()+((j.expires_in||3600)*1000)});
  DATASTORE.setUser(sbUserFrom(j.user));
  await sbSyncDown(guestRaw ? JSON.parse(guestRaw) : null);
}
function sbHashSession(){
  const h = String(location.hash||"").replace(/^#/,"");
  if(h.indexOf("access_token=") < 0) return false;
  const q = new URLSearchParams(h);
  sbSetSession({access_token:q.get("access_token"), refresh_token:q.get("refresh_token")||"", expires_at: Date.now()+(parseInt(q.get("expires_in")||"3600",10)*1000)});
  try{ history.replaceState(null, "", location.pathname + location.search); }catch(e){}
  return true;
}
function sbAnswered(x){ return x ? Object.keys(x.seenQ||{}).length : -1; }

/* Merge two saved states so nobody loses work. Used when a guest signs in,
   and when a second device signs in to an account that already has progress:
   answers, cards, achievements and study time are unioned, never replaced. */
function mergeStates(remote, local){
  if(!remote) return local || {};
  if(!local) return remote;
  const out = Object.assign(STORE.defaults(), remote);
  const uni = function(field){
    const a = remote[field] || {}, b = local[field] || {};
    const o = Object.assign({}, a);
    Object.keys(b).forEach(function(k){
      if(o[k] === undefined) o[k] = b[k];
      else if(typeof o[k] === "number" && typeof b[k] === "number") o[k] = Math.max(o[k], b[k]);
      else if(o[k] !== true) o[k] = o[k] || b[k];
    });
    return o;
  };
  out.seenQ = uni("seenQ");
  out.cards = uni("cards");
  out.notesRead = uni("notesRead");
  out.fav = uni("fav");
  out.ach = uni("ach");
  out.readPos = uni("readPos");
  out.days = uni("days");
  out.studyMs = uni("studyMs");
  out.wrong = {};
  [remote.wrong||{}, local.wrong||{}].forEach(function(w){ Object.keys(w).forEach(function(k){ if(!out.seenQ[k]) out.wrong[k] = w[k]; }); });
  out.written = {};
  [remote.written||{}, local.written||{}].forEach(function(w){ Object.keys(w).forEach(function(k){ if(out.written[k] === undefined) out.written[k] = w[k]; }); });
  const hist = (remote.history||[]).concat(local.history||[]);
  out.history = hist.slice(Math.max(0, hist.length - 100));
  out.best = Math.max(remote.best||0, local.best||0);
  const rl = remote.lastDay || "", ll = local.lastDay || "";
  out.streak = (ll >= rl) ? (local.streak||0) : (remote.streak||0);
  out.lastDay = (ll >= rl) ? (local.lastDay||null) : (remote.lastDay||null);
  out.lastQ = local.lastQ || remote.lastQ || null;
  out.lastTopic = local.lastTopic || remote.lastTopic || null;
  ["goal","theme","sound","muted","pomo","aiKey","aiModel"].forEach(function(k){
    if(local[k] !== undefined) out[k] = local[k];
  });
  return out;
}

let SB_TABLES = null;   /* null = not checked, false = the SQL has not been run yet */
async function sbProbe(){
  const s = sbSession(); if(!s || !s.access_token) return SB_TABLES;
  try{ await SB.get("/rest/v1/states?select=user_id&limit=1", s.access_token); SB_TABLES = true; }
  catch(e){ SB_TABLES = false; }
  return SB_TABLES;
}
async function sbSyncDown(fallbackLocal){
  const s = sbSession(); if(!s || !s.access_token) return;
  let rows = [];
  try{ rows = await SB.get("/rest/v1/states?select=data,updated_at", s.access_token) || []; SB_TABLES = true; }
  catch(e){ SB_TABLES = false; return; }
  const remote = rows[0] && rows[0].data;
  const raw = localStorage.getItem(stateKey());
  const local = raw ? JSON.parse(raw) : (fallbackLocal || null);
  const merged = remote ? mergeStates(remote, local) : local;
  try{ if(merged) localStorage.setItem(stateKey(), JSON.stringify(merged)); }catch(e){}
  reloadState();
  if(remote && JSON.stringify(merged) !== JSON.stringify(remote)) sbPush(true);
}
let sbTimer = null;
function sbPush(now){
  if(!SB.on()) return;
  const s = sbSession(); const u = storedUser();
  if(!s || !u || !u.sub) return;
  const row = [{user_id: u.sub, data: JSON.parse(JSON.stringify(S)), updated_at: new Date().toISOString()}];
  const send = function(){
    SB.post("/rest/v1/states?on_conflict=user_id", row, s.access_token, {"Prefer":"resolution=merge-duplicates"}).catch(function(e){
      if(e && /PGRST205|Could not find the table|relation .* does not exist/i.test(String(e.message))) SB_TABLES = false;
    });
  };
  if(now){ send(); } else { clearTimeout(sbTimer); sbTimer = setTimeout(send, 1200); }
}
async function sbRestore(){
  if(!SB.on()) return false;
  const s = sbSession(); if(!s) return false;
  try{
    if(s.expires_at && Date.now() > s.expires_at - 60000 && s.refresh_token){ await sbRefresh(s.refresh_token); }
    if(!storedUser() || !storedUser().sub){
      const me = await SB.get("/auth/v1/user", s.access_token);
      if(me && me.id) DATASTORE.setUser(sbUserFrom(me));
    }
    await sbSyncDown();
    return true;
  }catch(e){ sbSetSession(null); return false; }
}

/* feature switches: what is off is out of the interface but still in the code,
   so it can come back by flipping one line. Nothing else in the app reads them. */
const FEATURES = {ai:false, calc:false};
try{ document.documentElement.classList.add(FEATURES.ai ? "hasai" : "noai");
     document.documentElement.classList.add(FEATURES.calc ? "hascalc" : "nocalc"); }catch(e){}

const DEF = STORE.DEFAULTS;
function blankState(){ return STORE.defaults(); }
function storedUser(){ return DATASTORE.getUser(); }
function uid(){ const u = storedUser(); return (u && u.sub) ? u.sub : "guest"; }
function stateKey(){ return LSKEY + "." + uid(); }
let S = loadState();
S.user = storedUser();
/* One-time reset he chose on 27 Dec: the anatomy bank was rebuilt from his own
   lecture deck, so every saved anatomy answer belonged to a question that no
   longer exists. Wipe the anatomy progress once, and leave the level and the
   XP exactly where they are. The flag keeps it from ever running again. */
(function anatomyFreshStart(){
  if(S.anatFresh) return;
  ["seenQ","wrong","fav"].forEach(function(k){
    if(!S[k]) return;
    Object.keys(S[k]).forEach(function(id){ if(/^anat-/.test(id)) delete S[k][id]; });
  });
  if(S.stats && S.stats.anat) S.stats.anat = {seen:0, correct:0};
  S.anatFresh = true;
  /* the written round is now pharmacology, pathology and anatomy only; the prompts that
     left took their positions with them, so the old self-grades are cleared once rather
     than land on a different prompt. */
  if(!S.writtenPrune){ S.written = {}; S.writtenPrune = true; }
  try{ DATASTORE.setState(stateKey(), JSON.stringify(S)); }catch(e){}
})();
function loadState(){
  /* the data layer validates every record and runs the versioned migrations,
     so a half-written save can never reach a screen as a real number */
  const r = STORE.load(stateKey(), {
    get:function(k){ return DATASTORE.getState(k); },
    set:function(k,v){ DATASTORE.setState(k,v); }
  });
  window.__loadReport = r.report;
  window.__loadRecovered = r.recovered;
  return r.state;
}
function save(){
  S.savedAt = Date.now();
  if(S.meta) S.meta.updatedAt = S.savedAt;
  const ok = DATASTORE.setState(stateKey(), JSON.stringify(S));
  if(ok && window.__booted) window.__savedOnce = true;
  sbPush();
}
function savedAgo(){
  if(!S.savedAt) return "لسه مفيش حفظ";
  const d = new Date(S.savedAt);
  let hh = d.getHours(), mm = String(d.getMinutes()).padStart(2,"0");
  const ap = hh >= 12 ? "م" : "ص";
  hh = hh % 12; if(hh === 0) hh = 12;
  return "آخر حفظ: " + hh + ":" + mm + " " + ap;
}
function reloadState(){
  S = loadState();
  S.user = storedUser();
  bootMigrate();
}
/* a save can arrive from an older build at any moment - on boot, after a
   reload, after a restore. The id migration needs the questions, so it lives
   here and every path that replaces the state calls it. */
function bootMigrate(){
  try{
    if(!S || S.schema >= STORE_VER) return;
    const log = STORE.migrate(S, {bank:BANK});
    if(log.length){ STORE.recomputeStats(S, BANK); save(); }
  }catch(e){ try{ console.warn("migration", e); }catch(_){} }
}

/* ---------- data ---------- */
/* microbiology is one lecture card: the notes of micro1-8 are merged into it,
   and the questions after enterococci keep their own card */
function mergeTopicGroup(list, id, title, en){
  const blocks = [], pearls = [];
  list.forEach(function(t){ (t.blocks||[]).forEach(function(b){ blocks.push(b); }); (t.pearls||[]).forEach(function(p){ pearls.push(p); }); });
  return {id:id, t:title, en:en, blocks:blocks, pearls:pearls};
}
const MICRO_UTI_TOPIC = mergeTopicGroup(NOTES_MICRO.slice(0,8), "microUTI", "Urinary tract infections · pp. 109–114", "The tract, the numbers, E. coli, the staphylococci, enterococci");
const MICRO_LATE_TOPIC = mergeTopicGroup(NOTES_MICRO.slice(8), "microLate", "Proteus & Pseudomonas · pp. 114–119", "The organisms that come after the enterococci");
const NOTES = {anat:NOTES_ANAT, histo:NOTES_HISTO, physio:NOTES_PHYSIO, patho:NOTES_PATHO.concat([MCQ_PATHO_L3_TOPIC]), parasito:[MCQ_PARASITO_TOPIC], biochem:[MCQ_BIOCHEM_STONES_TOPIC], micro:[MICRO_UTI_TOPIC, MICRO_LATE_TOPIC], pharm:NOTES_PHARM};
/* the questions that sit after the enterococci: same treatment, and each one
   gets the page of the book its answer comes from */
const MICRO_LATE_PAGES = [114, 115, 115, 115, 116, 116, 117, 118, 119, 112, 114, 115, 116];
/* the questions that sit after the enterococci are built when the bank arrives:
   they are cut out of the microbiology bank, so they cannot exist before it */
var MICRO_LATE = [];
/* the bank itself lives in bank.js and arrives after the first paint. These two
   start empty and are filled by installBank(); nothing that paints the home or
   opens a book reads them, and every screen that does waits on bankReady. */
var BANK = {};
const CARDS = [].concat(CARD_ANAT, CARD_HISTO, CARD_PHYSIO, CARD_PATHO, CARD_MICRO);
/* Every question carries an id that follows the question, not its place in the
   array: reordering, adding or rebuilding a bank can never move a saved answer
   onto a different question. One function decides it for every subject. */
function qhash(str){ return QID.hash(str); }
var QID_REPORT = {subjects:{}, duplicates:[], missing:0};

/* ===================== the bank arrives after the first paint =====================
   data.js carries what the home and the reader need. The question banks are
   about 880KB and no first-screen number needs them, so they live in bank.js,
   which is fetched beside the page and never blocks the first paint. Every
   screen that needs a question goes through this gate: it shows one loading row,
   and the work it asked for runs the moment the bank lands. Nothing here reads
   or writes saved progress until the bank is in and reconciled against it.
   ================================================================================ */
var BANK_STATE = "loading";            /* loading | ready | failed */
var BANK_WAITERS = [];
var BANK_TRIES = 0;
var PENDING_VIEW = null;
/* the screens whose every number is counted from the bank */
var BANK_VIEWS = {subjects:1, quiz:1, mistakes:1, past:1, mid:1, dash:1};

function bankReady(){ return BANK_STATE === "ready"; }
/* the home may paint before the bank, and must still paint if it never arrives */
function bankSettled(){ return BANK_STATE !== "loading"; }

function bankRowHtml(){
  if(BANK_STATE === "failed"){
    return '<div class="card tight bankload bad"><div class="bl-t">الأسئلة مش وصلت</div>'
      + '<div class="bl-s">الصفحة شغالة، بس بنك الأسئلة محتاج النت عشان ينزل. اتأكد من الاتصال وجرّب تاني.</div>'
      + '<button class="btn primary sm mt" onclick="retryBank()">جرّب تاني</button></div>';
  }
  return '<div class="card tight bankload"><span class="bl-spin" aria-hidden="true"></span>'
    + '<div class="bl-t">بيحمّل الأسئلة…</div>'
    + '<div class="bl-s">القراءة والكروت شغالين على طول، والأسئلة بتيجي في ثانية.</div></div>';
}
function paintBankLoading(view){
  var box = $("view-" + view);
  if(!box) return;
  box.innerHTML = bankRowHtml();
}
/* run fn now if the bank is in, otherwise the moment it lands */
function whenBank(fn){
  if(bankReady()) return true;
  if(BANK_STATE === "loading") BANK_WAITERS.push(fn);
  return false;
}
function flushBankWaiters(){
  var w = BANK_WAITERS.splice(0);
  w.forEach(function(f){ try{ f(); }catch(e){ try{ console.warn("bank waiter", e); }catch(_){} } });
}

/* the one place the bank becomes the app's: the same steps, in the same order,
   that used to run inline at the top of this file */
function installBank(){
  if(BANK_STATE === "ready") return;
  if(!window.__BANK_JS) return;
  /* the questions after the enterococci: cut out of the microbiology bank, and
     each one gets the page of the book its answer comes from */
  MICRO_LATE = MCQ_MICRO.filter(function(q){ return ["micro9","micro10","micro11"].indexOf(q.t) >= 0; }).map(function(q, i){
    q.t = "microLate";
    if(!q.page) q.page = MICRO_LATE_PAGES[i];
    if(!q.src) q.src = "Microbiology, p. " + q.page;
    return q;
  });
  /* pathology carries its own lecture-3 set beside the rest, and parasitology is
     a subject of its own: two banks imported from his JSON, each keeping its own
     set so nothing is merged into what was already there */
  BANK = {anat:MCQ_ANAT, histo:MCQ_HISTO, physio:MCQ_PHYSIO, patho:MCQ_PATHO.concat(MCQ_PATHO_L3), parasito:MCQ_PARASITO, biochem:MCQ_BIOCHEM_STONES, micro:MCQ_MICRO_UTI.concat(MICRO_LATE), pharm:MCQ_PHARM};
  /* the mid-term set joins each subject's bank as its own topic, so the bank and
     the topic screens count it apart from what was already there */
  if(typeof MCQ_MID !== "undefined"){
    Object.keys(MCQ_MID).forEach(function(sid){ BANK[sid] = (BANK[sid] || []).concat(MCQ_MID[sid]); });
    var midAt = {anat:0, histo:0, physio:0, micro:0, pharm:0, patho:1};
    Object.keys(midAt).forEach(function(sid){
      var sec = (SEC[sid] || [])[midAt[sid]];
      var mid = "mid" + sid.charAt(0).toUpperCase() + sid.slice(1);
      var live = (NOTES[sid] || []).some(function(t){ return t.id === mid; });
      if(sec && live && sec.ids.indexOf(mid) < 0) sec.ids.push(mid);
    });
  }
  Object.keys(BANK).forEach(function(s){ BANK[s].forEach(function(q){ q.s = s; }); });
  QID_REPORT = QID.assignAll(BANK);
  /* a save written by an older build still carries ids that followed the array
     position; the migration needs the questions, so it runs here, once */
  bootMigrate();
  filterArabicBanks();
  ALLQ.forEach(function(q){ BYID[q.id] = q; });
  /* the sweep items live outside ALLQ but still need a lookup, or a sweep set
     would open on a question it cannot find and finish itself as 0 of N */
  Object.keys(BANK).forEach(function(sid){ (BANK[sid]||[]).forEach(function(q){ BYID[q.id] = q; }); });
  /* the past-year items keep their own section: registered here, out of the bank */
  try{ registerPastItems(); }catch(e){ try{ console.warn("past items", e); }catch(_){} }
  BANK_STATE = "ready";
  window.__bankReady = true;
  window.__bankCounts = {bank:Object.keys(BANK).reduce(function(a,k){ return a + (BANK[k]||[]).length; }, 0), allq:ALLQ.length, byid:Object.keys(BYID).length};
  /* the saved state is reconciled against a bank that exists: run any earlier,
     and an answer to a question this build knows would be parked as unknown */
  try{ reconcileState(); }catch(e){ try{ console.warn("reconcile", e); }catch(_){} }
  try{ contentFixes(); }catch(e){ try{ console.warn("content fix", e); }catch(_){} }
  /* the screen he asked for while the bank was in flight */
  if(PENDING_VIEW){ var pv = PENDING_VIEW; PENDING_VIEW = null; try{ go(pv.view, pv.data, false); }catch(e){} }
  flushBankWaiters();
}

function bankFailed(why){
  try{ console.warn("bank.js", why); }catch(e){}
  if(BANK_TRIES < 3){ setTimeout(loadBank, 1200 * BANK_TRIES); return; }
  BANK_STATE = "failed";
  window.__bankReady = false;
  try{ toast("مش قادر أجيب الأسئلة، اتأكد من النت وجرّب تاني"); }catch(e){}
  if(PENDING_VIEW) paintBankLoading(PENDING_VIEW.view);
  try{ if(CURRENT === "home") renderHome(); }catch(e){}
}
function retryBank(){ BANK_TRIES = 0; BANK_STATE = "loading"; loadBank(); }
function loadBank(){
  if(BANK_STATE === "ready") return;
  if(typeof document === "undefined" || !document.head) return;
  BANK_TRIES++;
  var s = document.createElement("script");
  s.src = "bank.js?v=" + (window.__BUILD || "1");
  s.onload = function(){
    if(!window.__BANK_JS){ bankFailed("did not evaluate"); return; }
    try{ installBank(); }catch(e){ bankFailed(e && e.message ? e.message : "install"); }
  };
  s.onerror = function(){ bankFailed("network"); };
  document.head.appendChild(s);
}

/* ---------- content repairs ----------
   Two stems were repaired after he had already answered them. A histology
   question's id is the hash of its stem, so the answer is moved from the old
   wording to the new one rather than left behind as an orphan. And one question
   had a distractor replaced under a stored answer: that single record is
   cleared, because he never saw the option that stands there now. Both run once,
   and nothing else in his data is touched. */
var CONTENT_FIX_1 = {
  renamed: [
    {sid:"histo", was:"Compared with the laminae rarae, the lamina densa i is:",
                   now:"Compared with the laminae rarae, the lamina densa is:"}
  ],
  cleared: [
    {sid:"histo", was:"Compared with the distal tubule, the proximal tubule i is:",
                   now:"Compared with the distal tubule, the proximal tubule is:"}
  ]
};
function contentFixes(){
  if(typeof S === "undefined" || !S || !S.meta || S.meta.contentFix1) return;
  function findQ(sid, stem){
    var list = (typeof BANK !== "undefined" && BANK[sid]) || [];
    for(var i=0;i<list.length;i++){ if(list[i].q === stem) return list[i]; }
    return null;
  }
  function dropRecord(id){
    if(!id) return;
    delete S.seenQ[id]; delete S.wrong[id]; delete S.fixed[id]; delete S.cards[id];
    if(Array.isArray(S.attempts)) S.attempts = S.attempts.filter(function(a){ return !a || a.q !== id; });
  }
  var moved = 0, cleared = 0;
  (CONTENT_FIX_1.renamed || []).forEach(function(fix){
    var q = findQ(fix.sid, fix.now || fix.was); if(!q) return;
    var oldId = QID.stableId({q:fix.was}, fix.sid), newId = q.id;
    if(oldId === newId) return;
    ["seenQ","wrong","fixed","cards","fav","notesRead","readPos"].forEach(function(k){
      var m = S[k];
      if(m && typeof m === "object" && m[oldId] !== undefined){ m[newId] = m[oldId]; delete m[oldId]; }
    });
    if(Array.isArray(S.attempts)) S.attempts.forEach(function(a){ if(a && a.q === oldId) a.q = newId; });
    moved++;
  });
  (CONTENT_FIX_1.cleared || []).forEach(function(fix){
    dropRecord(QID.stableId({q:fix.was}, fix.sid));
    var q = findQ(fix.sid, fix.now || fix.was);
    if(q) dropRecord(q.id);
    cleared++;
  });
  S.meta.contentFix1 = 1;
  save();
  if(moved || cleared) console.log("content fixes: moved " + moved + ", cleared " + cleared);
}
try{ if(QID_REPORT.duplicates.length) console.warn("duplicate question ids", QID_REPORT.duplicates); }catch(e){}
var ALLQ = [];
function rebuildAllQ(){ ALLQ.length = 0; ['anat','histo','physio','patho','parasito','biochem','micro','pharm'].forEach(function(sid){
  /* the sweep set is its own thing: it never joins the bank, the random pools or "all questions" */
  ALLQ = ALLQ.concat((BANK[sid]||[]).filter(function(q){ return !q.sweep; })); }); }
const TOPICS = {}; const TOPICLIST = [];
Object.keys(NOTES).forEach(function(s){ NOTES[s].forEach(function(t){ const o = Object.assign({s:s}, t); TOPICS[t.id] = o; TOPICLIST.push(o); }); });

/* the mid-term set registers its own topic per subject, beside the lecture topics */
if(typeof MID_TOPICS !== "undefined") MID_TOPICS.forEach(function(tp){
  var sid = tp.id.slice(3).toLowerCase();
  (NOTES[sid] = NOTES[sid] || []).push(tp);
  var o = Object.assign({s:sid}, tp); TOPICS[tp.id] = o; TOPICLIST.push(o);
});CARDS.forEach(function(c,i){ c.id = "c"+i; });
const SUBCOL = {}; SUBJECTS.forEach(function(s){ SUBCOL[s.id] = s.color; });

function qsByTopic(tid){ return ALLQ.filter(function(q){ return q.t === tid; }); }
function cardsByTopic(tid){ return CARDS.filter(function(c){ return c.t === tid; }); }
function subjStats(sid){
  /* counted from the answers that exist, never from a stored counter: seen is
     different questions, acc is attempts, latest is the last answer */
  const x = AN.scan(S, (BANK[sid]||[]).filter(function(q){ return !q.sweep; }));
  return {seen:x.uniq, correct:x.latestOk, total:x.total, pct:x.coverage, acc:x.attemptAcc,
          latest:x.latestAcc, attempts:x.attempts, state:x.state};
}
function mastery(){
  const x = AN.overall(S, ALLQ);
  return {seen:x.uniq, total:x.total, pct:x.coverage, acc:x.attemptAcc, latest:x.latestAcc, attempts:x.attempts};
}
function todayKey(){ const d = new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function bumpStreak(){
  const t = todayKey();
  if(S.lastDay === t) return;
  const y = new Date(); y.setDate(y.getDate()-1);
  const yk = y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();
  S.streak = (S.lastDay === yk) ? (S.streak+1) : 1;
  S.lastDay = t;
}
function beep(kind){ fx(kind === "ok" ? "ok" : "bad"); }
function addStudyTime(ms){
  const k = todayKey();
  S.studyMs[k] = (S.studyMs[k] || 0) + Math.max(0, ms);
  save();
}
function todayStudyMin(){ return Math.round((S.studyMs[todayKey()] || 0) / 60000); }
const ACH = [
  {id:"first", name:"أول خطوة", desc:"جاوب أول سؤال", test:function(){ return Object.keys(S.seenQ).length >= 1; }},
  {id:"hundred", name:"المئة", desc:"جاوب 100 سؤال", test:function(){ return Object.keys(S.seenQ).length >= 100; }},
  {id:"clean", name:"صفحة بيضاء", desc:"صفّر قائمة الأخطاء بعد 50 سؤال", test:function(){ return Object.keys(S.seenQ).length >= 50 && AN.mistakes(S, BYID).filter(function(r){ return r.open; }).length === 0; }},
  {id:"streak3", name:"ثلاثة على التوالي", desc:"ذاكر 3 أيام ورا بعض", test:function(){ return S.streak >= 3; }},
  {id:"streak7", name:"أسبوع كامل", desc:"ذاكر 7 أيام ورا بعض", test:function(){ return S.streak >= 7; }},
  {id:"subject", name:"مادة كاملة", desc:"شوف كل أسئلة مادة واحدة", test:function(){ return SUBJECTS.some(function(x){ return subjStats(x.id).seen >= subjStats(x.id).total; }); }},
  {id:"mock", name:"نجحت في المحاكاة", desc:"جيب 60% أو أكتر في امتحان محاكاة", test:function(){ return (S.history||[]).some(function(h){ return h.mode === "exam" && h.total && (h.ok/h.total) >= 0.6; }); }},
  {id:"cards", name:"تمرين الاسترجاع", desc:"راجع 50 كارت", test:function(){ return STORE.reviewedCards(S) >= 50; }},
  {id:"written", name:"على الورق", desc:"علّم 10 إجابات مكتوبة إنك عرفتها", test:function(){ return Object.keys(S.written||{}).filter(function(k){ return S.written[k] === 2; }).length >= 10; }},
  {id:"deep", name:"جلسة عميقة", desc:"خلّص جلسة 20 سؤال بدون غلطة", test:function(){ return (S.history||[]).some(function(h){ return h.total >= 20 && h.ok === h.total; }); }}
];
function checkAch(){
  const fresh = [];
  ACH.forEach(function(a){
    if(S.ach[a.id]) return;
    let ok = false; try{ ok = a.test(); }catch(e){}
    if(ok){ S.ach[a.id] = Date.now(); fresh.push(a); }
  });
  if(fresh.length){ save(); fresh.forEach(function(a){ celebrate(a); }); }
  return fresh;
}
function celebrate(a){
  beep("ok"); setTimeout(function(){ beep("ok"); }, 120);
  toast("إنجاز: "+a.name);
}
function addXp(){ bumpStreak(); checkAch(); save(); paintChips(); }


const ICONS = {
 home:'<path d="M3 10.6 12 3l9 7.6V21h-6v-6h-6v6H3z"/>',
 flag:'<path d="M6 21V3"/><path d="M6 4h10l-2 3.5L16 11H6z"/>',
 book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h6z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6"/>',
 cards:'<rect x="3" y="6" width="12" height="15" rx="2.5"/><path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3H19a2 2 0 0 1 2 2v12"/>',
 bot:'<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M9.5 16.5h5"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
 bell:'<path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
 user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>',
 repeat:'<path d="M4 10a4 4 0 0 1 4-4h10"/><path d="M15 3l3 3-3 3"/><path d="M20 14a4 4 0 0 1-4 4H6"/><path d="M9 21l-3-3 3-3"/>',
 exam:'<rect x="5" y="4" width="14" height="17" rx="2.5"/><rect x="9" y="2" width="6" height="4" rx="1.2"/><path d="M9 11h6M9 15h4"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8 11h1M12 11h1M16 11h1M8 15h1M12 15h1M16 15h1M8 18h1M12 18h1M16 18h1"/>',
 chart:'<path d="M4 20V11M10 20V5M16 20v-6M22 20H2"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v1.5A3 3 0 0 0 8 9.5M16 5h3v1.5a3 3 0 0 1-3 3"/><path d="M12 13v4M9 21h6"/>',
 sound:'<path d="M4 9.5v5h3l5 4V5.5l-5 4z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
 mute:'<path d="M4 9.5v5h3l5 4V5.5l-5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
 moon:'<path d="M21 12.5A8.5 8.5 0 1 1 11.5 3a6.5 6.5 0 0 0 9.5 9.5z"/>',
 download:'<path d="M12 3v12M7 11l5 5 5-5M5 21h14"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
 check:'<path d="M4 12.5l5 5L20 6.5"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 arrow:'<path d="M9 6l6 6-6 6"/>',
 chev:'<path d="M14 6l-6 6 6 6"/>',
 key:'<circle cx="8" cy="8" r="4"/><path d="M11 11l9 9M17 17l2-2M20 20l2-2"/>',
 anatomy:'<circle cx="12" cy="5" r="2.4"/><path d="M12 8v6M8 10h8M12 14l-3 7M12 14l3 7"/>',
 histo:'<path d="M6 20h12M9 20V10a3 3 0 0 1 6 0v3"/><path d="M7 13h6M13 6l3-3"/>',
 physio:'<path d="M3 12h4l2-6 4 12 2-6h6"/>',
 patho:'<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="10" r="2"/>',
 bolt:'<path d="M13 2 4.5 14H10l-1 8 9-12h-5.5z"/>',
 flame:'<path d="M12 3c3 3.5 5 5.5 5 9a5 5 0 0 1-10 0c0-1.8.8-3.2 2-4.5.4 1.6 1.2 2.4 2.2 2.6C11.5 8.5 11.6 6 12 3z"/>',
 micro:'<ellipse cx="12" cy="13" rx="5" ry="6.5"/><path d="M12 6.5V3M7.5 9L4 6M16.5 9L20 6M7 13H3M17 13h4M8 18l-2.5 2.5M16 18l2.5 2.5"/>'
};
ICONS.star = '<path d="M12 3.6l2.6 5.3 5.8.9-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.8l5.8-.9z"/>';
ICONS.starOff = '<path d="M12 3.6l2.6 5.3 5.8.9-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.8l5.8-.9z"/>';
ICONS.grid = '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>';
ICONS.back = '<path d="M15 5l-7 7 7 7"/>';
ICONS.exit = '<path d="M10 5H5v14h5"/><path d="M16 8l4 4-4 4"/><path d="M20 12H9"/>';
/* ---- the brand set: one 24 grid, stroke 2, rounded caps, from the Lovart sheet ---- */
ICONS.today      = '<rect x="2" y="4" width="20" height="18" rx="3"/><path d="M7 2V6M17 2V6"/><circle cx="12" cy="13" r="2.5" fill="currentColor" stroke="none"/>';
ICONS.study      = '<path d="M12 7C9 3 5 2 2 4V20C5 19 9 19 12 22C15 19 19 19 22 20V4C19 2 15 3 12 7Z"/><path d="M12 7V22"/>';
ICONS.solve      = '<circle cx="12" cy="12" r="10"/><path d="M8 12L11 15L16 10"/>';
ICONS.progress   = '<path d="M5 20V14M12 20V9M19 20V3"/>';
ICONS.flashcards = '<path d="M9 6V4A2 2 0 0 1 11 2H20A2 2 0 0 1 22 4V16A2 2 0 0 1 20 18H18"/><rect x="2" y="6" width="16" height="16" rx="2.5"/>';
ICONS.mistakes   = '<path d="M22 13A10 10 0 1 1 19.1 4.9L21.5 7.3"/><path d="M21.5 3V7.5H17"/>';
/* the sheet's continue arrow points right; the page reads right to left, so it is mirrored */
ICONS.continue   = '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M17 12H7M11 8L7 12L11 16"/>';
ICONS.home = ICONS.today;
ICONS.book = ICONS.study;
ICONS.target = ICONS.solve;
ICONS.chart = ICONS.progress;
ICONS.cards = ICONS.flashcards;
ICONS.flag = ICONS.mistakes;
/* the arch: the logo mark, kept on its own grid because it is not a 24 square */
function icArch(cls){
  return '<svg class="ic-arch '+(cls||'')+'" viewBox="572 240 456 420" fill="none" stroke="currentColor" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M584 648V468A216 216 0 0 1 1016 468V648H896V468A96 96 0 0 0 704 468V648Z"/></svg>';
}

function ic(name, cls){
  const p = ICONS[name] || ICONS.more;
  return '<svg class="ic-svg '+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}

/* ---------- helpers ---------- */
const $ = function(id){ return document.getElementById(id); };
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
/* Arabic-Indic digits and plurals, for every screen outside the home's closure */
/* a slash fraction is one unbreakable LTR run: the isolate characters survive
   CSS direction rules that a dir attribute does not. */
function frac(a,b){ return pairL(aD(a), aD(b)); }
/* a bare pair, drawn as three boxes in one LTR flex row: DOM order is visual
   order, so no bidi rule can put the numerator on the right. */
function pairL(a,b){ return '<span class="pcell"><span>'+a+'</span><span class="ps">/</span><span>'+b+'</span></span>'; }
function aD(n){ return String(n==null?"":n).replace(/[0-9]/g, function(d){ return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
function aP(n){ var v = Math.round(n); return v ? aD(v)+"%" : "\u2014%"; }
function aZ(n){ var v = Math.round(n||0); return v ? aD(v) : "\u2014"; }
function aPl(n, one, two, few, many){
  if(n === 1) return one;
  if(n === 2) return two;
  var t = n % 100;
  if(t >= 3 && t <= 10) return few;
  return many;
}
function aCount(n, one, two, few, many){
  /* the dual and the singular carry the number in Arabic, so they take no digit */
  if(n === 1) return one;
  if(n === 2) return two;
  return aD(n) + " " + aPl(n, one, two, few, many);
}
function toast(msg){
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove("show"); }, 1400);
}
function openModal(html){ $("modalCard").innerHTML = html; $("modal").hidden = false; }
function closeModal(){ $("modal").hidden = true; }
document.addEventListener("click", function(e){ if(e.target && e.target.id === "modal") closeModal(); });

let AC = null;
function beep(kind){
  if(!S.sound || S.muted) return;
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.connect(g); g.connect(AC.destination);
    const f = kind==="ok" ? [660, 990] : kind==="bad" ? [220, 160] : [520, 520];
    o.type = "sine"; o.frequency.value = f[0];
    g.gain.setValueAtTime(0.0001, AC.currentTime);
    g.gain.exponentialRampToValueAtTime(0.06, AC.currentTime+0.01);
    if(kind==="ok"||kind==="bad"){ o.frequency.setValueAtTime(f[1], AC.currentTime+0.08); }
    g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime+0.18);
    o.start(); o.stop(AC.currentTime+0.2);
  }catch(e){}
}
function paintChips(){
  const st = $("chipStreak");
  if(st) st.innerHTML = ic('flame')+" <b>"+S.streak+"</b>";
}
function applyTheme(){ document.documentElement.setAttribute("data-theme", S.theme==="dark"?"dark":"light"); }

/* ---------- navigation ---------- */
const VIEWS = ["home","dash","modules","subjects","quiz","cards","reader","more","mistakes","past","mid"];
let CURRENT = "home";
const STACK = [];
function go(view, data, push){
  /* Retired screens remain inaccessible even through an old bookmark or stale button. */
  if(view === "practical" || view === "ai" || VIEWS.indexOf(view) < 0){
    view = "home"; data = null; push = false;
  }
  if(push !== false && CURRENT !== view) STACK.push({v:CURRENT});
  if(view === "mistakes"){ if(!MIST_KEEP) MIST_SCOPE = null; MIST_KEEP = false; }
  CURRENT = view;
  VIEWS.forEach(function(v){ const el = $("view-"+v); if(el) el.hidden = (v !== view); });
  /* focus mode ends the moment he leaves the quiz */
  if(view !== "quiz"){ try{ document.documentElement.classList.remove("qopen"); }catch(e){} }
  document.querySelectorAll(".navbtn").forEach(function(b){ b.classList.toggle("on", b.dataset.go === view); });
  document.querySelectorAll("#tabrow button, #nav .navbtn").forEach(function(b){ b.classList.toggle("on", b.dataset.go === view); });
  if(view === "mistakes" || view === "mid"){ const mb = document.querySelector('#nav .navbtn[data-go="quiz"]'); if(mb) mb.classList.add("on"); }
  const main = $("view-"+view);
  /* a screen whose every number comes from the bank: one loading row, and the
     screen he asked for opens the moment the bank lands */
  const _gated = !!BANK_VIEWS[view] && !bankReady();
  if(_gated){ PENDING_VIEW = {view:view, data:data}; paintBankLoading(view); }
  else {
  PENDING_VIEW = null;
  if(view === "home") renderHome();
  else if(view === "dash") renderDash();
  else if(view === "modules") renderModules();
  else if(view === "subjects") renderSubjects(data);
  else if(view === "quiz") renderQuiz(data);
  else if(view === "cards") renderCards(data);
  else if(view === "reader") renderReader();
  else if(view === "more") renderMore();
  else if(view === "mistakes") renderMistakes();
  else if(view === "past") renderPast();
  else if(view === "mid") renderMid();
  }
  /* focus mode follows the screen, whichever order the render happened in */
  try{ document.documentElement.classList.toggle("qopen", view === "quiz" && !!document.querySelector("#view-quiz .qcard")); }catch(e){}
  if(push !== false && history.replaceState){ try{ history.replaceState(null, "", "#"+view); }catch(e){} }
  window.scrollTo({top:0, behavior:"instant"});
  save();
}
function back(){
  const p = STACK.pop();
  if(p) go(p.v, p.d, false); else go("home", null, false);
}
document.addEventListener("click", function(e){
  const nb = e.target.closest("[data-go]");
  if(nb){ STACK.length = 0; go(nb.dataset.go); }
});

/* ---------- home ---------- */
function renderHome(){
  /* the home is already painted as static markup in index.html; painting it again
     before the bank is here would draw counts that are not true yet */
  if(!bankSettled()) return;
  const m = mastery();
  const today = S.days[todayKey()] || 0;
  const pct = Math.min(100, Math.round(today / (S.goal||20) * 100));
  const lastTopic = S.lastTopic ? TOPICS[S.lastTopic] : null;
  const weak = weakestTopic();
  const name = S.user && S.user.name ? S.user.name.split(" ")[0] : "";
  const h = [];
  h.push('<div class="hero"><div class="kicker">موديول الرينال · بنك الأسئلة</div>');
  h.push('<h1>'+(name? "أهلاً بعودتك، "+esc(name)+"." : "ذاكر بذكاء.")+'<br><span class="two">وافهم الترابط.</span></h1>');
  h.push('<p dir="ltr" style="text-align:right">'+(name? "كل موادك وأسئلتها وكروتها في مكان واحد." : "كل مواد الرينال: التشريح والهستولوجي والفسيولوجي والباثولوجي والميكروبيولوجي، مع ملخصات وأسئلة وشرح.")+'</p>');
  h.push('<div class="ringwrap"><div class="ring" style="--p:'+pct+'"><span>'+today+'/'+(S.goal||20)+'</span></div>');
  h.push('<div class="grow"><div style="font-weight:800;font-size:15px">هدف النهاردة</div><div class="mut ltr" dir="ltr" style="font-size:12.5px;text-align:right">'+pct+'% خلصت · حافظ على السلسلة');
  h.push('<div class="cta"><button class="btn primary" onclick="'+(S.lastQ?"resumeQuestion()":"startDaily()")+'">كمّل من حيث وقفت</button><button class="btn wide mt" onclick="startDaily()">جلسة النهاردة (٢٠ سؤال)</button></div></div></div></div>');

  h.push('<div class="card statrow">');
  h.push('<div class="sc"><div class="n">'+m.seen+'</div><div class="l">محلولة من '+m.total+'</div></div>');
  h.push('<div class="sc"><div class="n">'+accAll()+'%</div><div class="l">نسبة الصح</div></div>');
  h.push('<div class="sc"><div class="n">'+S.streak+'</div><div class="l">أيام متواصلة</div></div>');
  h.push('</div>');
  h.push('<div class="savedline"><span class="dot"></span>'+savedAgo()+'</div>');

  if(window.GAME) h.push(GAME.card());
  if(window.PLAN) h.push(PLAN.card());
  h.push('<div class="sechead"><h3>كمّل من حيث وقفت</h3></div>');
  if(lastTopic) h.push(qact("clock","كمّل من حيث وقفت","آخر حاجة فتحتها: "+esc(lastTopic.t), "openTopic('"+lastTopic.id+"')"));
  if(S.lastQ) h.push(qact("bolt","رجوع لآخر سؤال","سؤال في "+esc((TOPICS[(BYID[S.lastQ]||{}).t]||{}).t||"")+" · كمّل من مكانك", "resumeQuestion()"));
  if(weak) h.push(qact("target","أضعف نقطة عندك", esc(weak.t)+" · "+weak.acc+"% صح", "quizTopic('"+weak.id+"')"));
  const _openWrong = AN.mistakes(S, BYID).filter(function(r){ return r.open; }).length;
  if(_openWrong) h.push(qact("repeat","راجع أخطاءك", _openWrong+" سؤال محتاج مراجعة", "openMistakes()"));
  h.push(qact("bolt","الجديد على المنصة", aCount((typeof NEWS!=="undefined"?NEWS.length:0),"تحديث واحد","تحديثين","تحديثات","تحديث") + " · الأحدث الأول", "openNews()"));
  h.push(qact("book","المكتبة","كتبه الأصلية مقروءة جوه المنصة", "go('reader')"));
  h.push(qact("exam","امتحان تجريبي","٢٥ سؤال · ٢٠ دقيقة · النتيجة في الآخر", "startExam()"));


  h.push('<div class="sechead"><h3>المواد</h3><span class="link" onclick="go(\'subjects\')">الكل</span></div>');
  h.push('<div class="subjgrid">');
  SUBJECTS.forEach(function(s){ h.push(subjectTile(s, subjStats(s.id))); });
  h.push('</div>');
  h.push('<div class="sig">Mind Palace · Abqareeno</div>');
  $("view-home").innerHTML = h.join("");
}
function accAll(){ return AN.overall(S, ALLQ).attemptAcc; }
function qact(icn,t1,t2,fn){
  const eng = !/[\u0600-\u06FF]/.test(t2);
  const t2h = eng ? '<span class="ltr" dir="ltr">'+t2+'</span>' : t2;
  return '<div class="qact" onclick="'+fn+'"><div class="ic">'+ic(icn)+'</div><div class="tx"><div class="t1">'+t1+'</div><div class="t2">'+t2h+'</div></div><div class="mut2">›</div></div>';
}
function weakestTopic(){
  const rows = AN.topics(S, ALLQ, TOPICS).filter(function(t){ return t.uniq >= 2 && t.state !== "mastered"; });
  if(!rows.length) return null;
  const w = rows.slice().sort(function(a,b){ return (a.attemptAcc - b.attemptAcc) || (a.coverage - b.coverage); })[0];
  return {id:w.id, t:w.name, acc:w.attemptAcc, state:w.state};
}

/* ---------- subjects & notes ---------- */


/* ---------- language guard: only English stems/options reach the bank ---------- */
function isArabicText(s){
  return /[\u0600-\u06FF]/.test(String(s || ''));
}
var BANK_HIDDEN = {patho:0, micro:0};
/* only English stems and options reach the bank; runs once, the moment the bank
   arrives, before any screen can count a question */
function filterArabicBanks(){
  Object.keys(BANK).forEach(function(sid){
    var arr = BANK[sid] || [];
    var keep = arr.filter(function(q){
      var stem = q.q || '';
      var opts = (q.o || []).join(' ');
      return !isArabicText(stem) && !isArabicText(opts);
    });
    BANK_HIDDEN[sid] = arr.length - keep.length;
    BANK[sid] = keep;
  });
  rebuildAllQ();
}

function subjectTile(s, st){
  /* count the questions a student can actually practise: the sweep set is a
     separate drill, so it must not inflate a subject's total */
  const files = (NOTES[s.id]||[]).length, qs = (BANK[s.id]||[]).filter(function(q){ return !q.sweep; }).length;
  const isBook = !files && !qs;
  const action = isBook ? ("openBook('" + (s.book||s.id) + "')") : ("openSubject('" + s.id + "')");
  const translating = !isBook && qs === 0 && (BANK_HIDDEN[s.id] || 0) > 0;
  const meta = isBook ? 'كتابه في المكتبة'
    : translating ? 'الأسئلة بتتترجم'
    : aCount(qs,"سؤال","سؤالين","أسئلة","سؤال");
  const right = isBook ? 'كتاب' : aP(st.pct);
  const w = isBook ? 100 : Math.max(2, st.pct);
  return '<button class="subjtile" style="--c:' + s.color + '" onclick="' + action + '">'
   + '<div class="stitop"><span class="sticon">' + ic(s.icon) + '</span><span class="stpct">' + right + '</span></div>'
   + '<div class="stname">' + s.name + '</div>'
   + '<div class="stmeta">' + meta + '</div>'
   + '<div class="stbar"><i style="width:' + w + '%"></i></div>'
   + '</button>';
}

function renderSubjects(){
  const h = ['<div class="sec"><div class="sec-h"><h2>المواد والكتب</h2><span class="meta">'+aCount(SUBJECTS.length,"مادة","مادتين","مواد","مادة")+' · '+aCount(BOOKS.length,"كتاب","كتابين","كتب","كتاب")+'</span></div></div>'];
  if(window.GAME) h.push(GAME.stripBar());
  h.push('<div class="subjgrid">');
  SUBJECTS.forEach(function(s){
    const st = subjStats(s.id);
    h.push(subjectTile(s, st));
  });
  h.push('</div>');
  h.push('<div class="sec"><div class="sec-h"><h2>الكتب</h2><span class="meta">'+aCount(BOOKS.length,"كتاب","كتابين","كتب","كتاب")+'</span></div>');
  BOOKS.forEach(function(b){
    const at = ((S.readPos||{})[b.id]) || 0;
    h.push('<button class="drow" onclick="openBook(\''+b.id+'\')"><span class="line"><span class="n">'+esc(b.t)+'</span><span class="p">'+(at ? 'ص. '+aD(at) : '')+'</span></span>'
      + '<span class="sub">'+aD(b.kb)+' كيلوبايت</span></button>');
  });
  h.push('</div>');
  h.push('<div class="sec"><button class="row drow" onclick="go(\'quiz\')"><span class="line"><span class="n">بنك الأسئلة الكامل</span><span class="p">'+aCount(ALLQ.length,"سؤال","سؤالين","أسئلة","سؤال")+'</span></span><span class="sub">شرح تحت كل سؤال</span></button></div>');
  $("view-subjects").innerHTML = h.join("");
}
function secGroups(sid, list){
  const secs = (typeof SEC !== "undefined" && SEC[sid]) || [];
  const used = {};
  const out = secs.map(function(s){
    const topics = s.ids.map(function(id){ const t = list.filter(function(x){ return x.id === id; })[0]; if(t) used[id] = 1; return t; }).filter(Boolean);
    return {n:s.n, en:s.en, topics:topics, q:s.q || null};
  }).filter(function(g){ return g.topics.length; });
  const rest = list.filter(function(t){ return !used[t.id]; });
  if(rest.length) out.push({n:"ملفات أخرى", en:"", topics:rest});
  return out;
}
let PICK = {sid:null, sel:{}, f:{}};
function pickStore(){ try{ return JSON.parse(localStorage.getItem('mp.pick')||'{}'); }catch(e){ return {}; } }
function pickSave(){ try{ const all = pickStore(); all[PICK.sid] = PICK.sel; localStorage.setItem('mp.pick', JSON.stringify(all)); }catch(e){} }
function interleaveIds(ids){
  const groups = {};
  ids.forEach(function(id){ const t = (BYID[id] || {}).t || ''; (groups[t] = groups[t] || []).push(id); });
  Object.keys(groups).forEach(function(k){
    const a = groups[k];
    for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
  });
  const keys = Object.keys(groups), out = [];
  let more = true;
  while(more){ more = false; keys.forEach(function(k){ if(groups[k].length){ out.push(groups[k].shift()); more = true; } }); }
  return out;
}
function pickReset(sid){ if(PICK.sid !== sid){ PICK = {sid:sid, sel:(pickStore()[sid] || {}), f:filterLoad(sid)}; } }

/* ---------- the bank filter ----------
   Four states of a question, read from the same records the analytics read:
   unsolved = no attempt at all, solved = at least one attempt, wrong = the
   latest answer was incorrect, flagged = he marked it to come back to. Chips
   combine by narrowing - every chosen state has to hold - so "flagged and
   unsolved" or "solved and wrong" are both possible. Nothing here invents a
   number: a question's state comes from S.seenQ, exactly what AN.scan reads. */
const QFILTERS = [
  {k:'u', t:'لسه ما اتحلّش'},
  {k:'f', t:'معلّم'},
  {k:'s', t:'اتحلّ'},
  {k:'w', t:'غلط'}
];
function qState(qid){
  const r = S.seenQ && S.seenQ[qid];
  const live = (typeof QZ !== 'undefined' && QZ && QZ.flags) ? QZ.flags[qid] : null;
  const fl = (S.flagged && S.flagged[qid]) || live;
  return {u:!r, s:!!r, w:!!r && !r.c, f:!!fl};
}
function filterOn(){ return QFILTERS.map(function(f){ return f.k; }).filter(function(k){ return PICK.f && PICK.f[k]; }); }
function filterSave(){
  try{ const all = JSON.parse(localStorage.getItem('mp.filt') || '{}'); all[PICK.sid] = PICK.f; localStorage.setItem('mp.filt', JSON.stringify(all)); }catch(e){}
}
function filterLoad(sid){
  try{ const all = JSON.parse(localStorage.getItem('mp.filt') || '{}'); return all[sid] || {}; }catch(e){ return {}; }
}
function filterMatch(sid, on){
  const bank = BANK[sid] || [];
  if(!on.length) return bank.map(function(q){ return q.id; });
  return bank.filter(function(q){
    const st = qState(q.id);
    return on.every(function(k){ return st[k]; });
  }).map(function(q){ return q.id; });
}
function filterIds(sid){ return filterMatch(sid, filterOn()); }
function toggleFilter(k){
  if(!PICK.f) PICK.f = {};
  if(PICK.f[k]) delete PICK.f[k]; else PICK.f[k] = 1;
  filterSave(); renderSubject();
}
function clearFilter(){ PICK.f = {}; filterSave(); renderSubject(); }
function startFiltered(sid, fresh){
  if(!whenBank(function(){ startFiltered(sid, fresh); })) return;
  const ids = filterIds(sid);
  if(!ids.length){ toast("مفيش سؤال بالفلتر ده"); return; }
  const on = filterOn();
  const key = "filt:" + sid + ":" + on.slice().sort().join("");
  if(!fresh && resumeRun(key)) return;
  startRun(interleaveIds(ids), ids.length + " سؤال", "practice", key);
}
function togglePick(tid){ if(PICK.sel[tid]) delete PICK.sel[tid]; else PICK.sel[tid] = 1; pickSave(); renderSubject(); }
function clearPick(){ PICK.sel = {}; pickSave(); renderSubject(); }
/* one lecture, as the student sees it: its page range and every question in it */
function secOf(sid, i){
  const sec = (typeof SEC !== "undefined" && SEC[sid]) ? SEC[sid] : null;
  return sec && sec[i] ? sec[i] : null;
}
function secIds(sid, i){
  const g = secOf(sid, i); if(!g) return [];
  const ids = [];
  /* a section may group notes by one set of ids and its questions by another:
     g.q names the question topics, g.ids the note files shown inside it */
  (g.q || g.ids || []).forEach(function(tid){ qsByTopic(tid).forEach(function(q){ ids.push(q.id); }); });
  return ids;
}
function quizSection(sid, i, fresh){
  if(!whenBank(function(){ quizSection(sid, i, fresh); })) return;
  const g = secOf(sid, i); if(!g) return;
  const key = "section:" + sid + ":" + i;
  if(!fresh && typeof resumeRun === "function" && resumeRun(key)) return;
  const ids = secIds(sid, i); if(!ids.length) return;
  startRun(typeof interleaveIds === "function" ? interleaveIds(ids) : ids, g.n, "practice", key);
}
function togglePickSec(sid, i){
  const g = secOf(sid, i); if(!g) return;
  const ids = g.q || g.ids || [];
  const allOn = ids.length && ids.every(function(t){ return PICK.sel[t]; });
  ids.forEach(function(t){ if(allOn) delete PICK.sel[t]; else PICK.sel[t] = 1; });
  pickSave(); renderSubject();
}
function quizAll(sid, fresh){
  const b = BANK[sid] || [];
  if(!b.length){ toast("أسئلة المادة دي لسه بتتترجم للإنجليزي"); return; }
  const key = "subj:" + sid;
  if(!fresh && resumeRun(key)) return;
  startRun(b.map(function(q){ return q.id; }), "كل أسئلة " + SUB(sid).name, "practice", key);
}
function startPick(fresh){
  if(!whenBank(function(){ startPick(fresh); })) return;
  const sel = Object.keys(PICK.sel).filter(function(t){ return qsByTopic(t).length > 0; });
  let ids = [];
  if(sel.length){ sel.forEach(function(t){ ids = ids.concat(qsByTopic(t).map(function(q){ return q.id; })); }); }
  else { ids = (BANK[PICK.sid] || []).map(function(q){ return q.id; }); }
  if(!ids.length){ toast("مفيش أسئلة في الاختيار ده"); return; }
  ids = interleaveIds(ids);
  const title = sel.length === 1 ? TOPICS[sel[0]].t
              : (sel.length ? sel.length + " ملفات" : "كل أسئلة " + SUB(PICK.sid).name);
  const key = sel.length ? "pick:" + PICK.sid + ":" + sel.slice().sort().join("|") : "subj:" + PICK.sid;
  if(!fresh && resumeRun(key)) return;
  startRun(ids, title, "practice", key);
}
function renderSubject(){
  const sid = PICK.sid, s = SUB(sid);
  let list = (NOTES[sid] || []).slice();
  const sec = (typeof SEC !== "undefined" && SEC[sid]) ? SEC[sid] : null;
  if(sec){
    const order = [];
    sec.forEach(function(g){ (g.ids||[]).forEach(function(id){ order.push(id); }); });
    list.sort(function(a,b){
      const ia = order.indexOf(a.id), ib = order.indexOf(b.id);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });
  }
  const all = BANK[sid] || [];
  const allSeen = all.filter(function(q){ return S.seenQ[q.id]; }).length;
  const validIds = {};
  list.forEach(function(t){ if(qsByTopic(t.id).length) validIds[t.id] = 1; });
  let pruned = false;
  Object.keys(PICK.sel).forEach(function(k){ if(!validIds[k]){ delete PICK.sel[k]; pruned = true; } });
  if(pruned) pickSave();
  const h = [];
  h.push('<div class="backrow"><button class="iconbtn" onclick="back()">→</button><div class="grow"><div style="font-weight:800">'+s.name+'</div>'+(s.en && s.en !== s.name ? '<div class="mut2" style="font-size:13px">'+s.en+'</div>' : '')+'</div><button class="btn sm" onclick="cardsSubject(\''+sid+'\')">كروت</button></div>');
  if(window.GAME) h.push(GAME.stripBar());
  h.push('<button class="allq" onclick="quizAll(\''+sid+'\')"><span class="aq-t">كل الأسئلة</span><span class="aq-n ltr" dir="ltr">'+all.length+' · '+allSeen+' تمت الإجابة</span><span class="aq-go">›</span></button>');
  /* the bank narrows to a state before he starts: four chips that combine, a
     live count, and one button that starts exactly the questions that match */
  const fOn = filterOn();
  const fN = filterMatch(sid, fOn).length;
  h.push('<div class="bankfilter">');
  h.push('<div class="bf-head"><span class="bf-t">فلتر البنك</span>');
  if(fOn.length) h.push('<button class="bf-clear" onclick="clearFilter()">امسح الفلتر</button>');
  h.push('</div><div class="bf-chips">');
  QFILTERS.forEach(function(f){
    /* each chip counts what it would give with the other chosen chips still on,
       so the numbers answer "what do I get if I add this one" */
    const others = fOn.filter(function(k){ return k !== f.k; });
    const n = filterMatch(sid, others.concat([f.k])).length;
    h.push('<button class="bf-chip'+(PICK.f[f.k] ? ' on' : '')+'" onclick="toggleFilter(\''+f.k+'\')">'+f.t+'<b class="ltr" dir="ltr">'+n+'</b></button>');
  });
  h.push('</div>');
  if(fOn.length){
    if(fN){
      h.push('<div class="bf-line">'+fN+' سؤال مطابق</div>');
      h.push('<button class="btn primary wide" style="margin-top:8px" onclick="startFiltered(\''+sid+'\')">ابدأ '+fN+' سؤال</button>');
    } else {
      h.push('<div class="bf-line">مفيش سؤال بالفلتر ده. شيل علامة من اللي فوق وشوف تاني.</div>');
    }
  }
  h.push('</div>');
  h.push('<div class="pickgrid">');
  /* the subject opens on its lectures, not on topic headings: one card per
     section, carrying the lecture's page range and how many questions it holds */
  const groups = secGroups(sid, list);
  let firstNewG = null;
  groups.forEach(function(g, gi){
    const qs = [];
    (g.q || g.topics.map(function(t){ return t.id; })).forEach(function(tid){ qsByTopic(tid).forEach(function(q){ qs.push(q); }); });
    if(firstNewG === null && qs.length && qs.filter(function(q){ return S.seenQ[q.id]; }).length < qs.length) firstNewG = gi;
  });
  if(firstNewG === null && groups.length) firstNewG = 0;
  groups.forEach(function(g, gi){
    const qs = [];
    (g.q || g.topics.map(function(t){ return t.id; })).forEach(function(tid){ qsByTopic(tid).forEach(function(q){ qs.push(q); }); });
    const seen = qs.filter(function(q){ return S.seenQ[q.id]; }).length;
    const pct = qs.length ? Math.round(seen / qs.length * 100) : 0;
    const allOn = g.topics.length && g.topics.every(function(t){ return PICK.sel[t.id]; });
    const on = allOn ? ' on' : '';
    const _ri = (typeof runInfo === "function") ? runInfo("section:" + sid + ":" + gi) : null;
    h.push('<div class="pickcell'+on+'" onclick="togglePickSec(\''+sid+'\','+gi+')">');
    h.push('<div class="pc-name">'+esc(g.n)+'</div>');
    h.push('<div class="pc-sub ltr" dir="ltr">'+esc((g.en ? g.en + ' · ' : '') + (qs.length ? qs.length + ' questions' : 'notes only'))+'</div>');
    h.push('<div class="pc-bar"><i style="width:'+pct+'%"></i></div>');
    h.push('<div class="pc-foot"><span class="pc-n ltr" dir="ltr">'+seen+'/'+qs.length+'</span>');
    const firstTopic = g.topics[0];
    const hasNotes = firstTopic && (TOPICS[firstTopic.id] || {}).blocks && (TOPICS[firstTopic.id] || {}).blocks.length;
    if(g.topics.length && hasNotes) h.push('<span class="pc-read" onclick="event.stopPropagation();openTopic(\''+firstTopic.id+'\')">اقرأ</span>');
    h.push('</div>');
    if(qs.length) h.push('<button class="btn '+((_ri || gi === firstNewG) ? 'primary ' : 'pc-start-sec ')+'wide pc-start" onclick="event.stopPropagation();quizSection(\''+sid+'\','+gi+')">'+(_ri ? 'كمّل ('+(_ri.i+1)+'/'+_ri.n+')' : 'ابدأ')+'</button>');
    if(_ri) h.push('<button class="btn sm wide" style="margin-top:6px" onclick="event.stopPropagation();quizSection(\''+sid+'\','+gi+',true)">من الأول</button>');
    h.push('</div>');
  });
  h.push('</div>');
  const sel = Object.keys(PICK.sel);
  let selCount = 0; sel.forEach(function(t){ selCount += qsByTopic(t).length; });
  $("view-subjects").innerHTML = h.join("");
  window.scrollTo(0,0);
}
function openSubject(sid){
  if(!whenBank(function(){ openSubject(sid); })) return; go("subjects"); pickReset(sid); renderSubject(); }
function openTopic(tid){
  if(!whenBank(function(){ openTopic(tid); })) return;
  go("subjects");
  const t = TOPICS[tid]; if(!t) return;
  S.lastTopic = tid; save();
  const qn = qsByTopic(tid).length, cn = cardsByTopic(tid).length;
  const h = [];
  h.push('<div class="backrow"><button class="iconbtn" onclick="back()">→</button><div><div style="font-weight:800;font-size:15px">'+esc(t.t)+'</div><div class="mut2" style="font-size:12px">'+esc(t.en||"")+'</div></div></div>');
  const _tr = (typeof runInfo === "function") ? runInfo("topic:"+tid) : null;
  h.push('<div class="row wrap mb"><button class="btn primary sm" onclick="quizTopic(\''+tid+'\')">'+(_tr ? 'كمّل ('+(_tr.i+1)+'/'+_tr.n+')' : 'اختبرني ('+qn+')')+'</button><button class="btn sm" onclick="cardsTopic(\''+tid+'\')">كروت ('+cn+')</button>'+(qn?'<button class="btn sm" onclick="readOnly(\''+tid+'\')">اقرأ الأسئلة</button>':'')+(FEATURES.ai ? '<button class="btn sm" onclick="askAIAbout(\''+tid+'\')">اسأل المدرّس</button>' : ''));
  if(_tr) h.push('<button class="btn sm" onclick="quizTopic(\''+tid+'\', true)">من الأول</button>');
  h.push('<div class="card">');
  if(!(t.blocks||[]).length && !(t.pearls||[]).length){
    h.push('<div class="mut" style="font-size:14.5px;line-height:1.7">الملف ده أسئلة بس: مفيش ملخص مكتوب ليه. اضغط «اختبرني» تبدأ الأسئلة، وكل سؤال معاه شرحه.</div>');
  }
  (t.blocks||[]).forEach(function(b){
    h.push('<div class="block"><h4>'+b.h+'</h4><ul>');
    (b.li||[]).forEach(function(x){ h.push('<li>'+x+'</li>'); });
    h.push('</ul></div>');
  });
  if(t.pearls && t.pearls.length){
    h.push('<div class="pearl"><h4>'+ic('bolt','sm')+' خلاصة تُسأل</h4><ul>');
    t.pearls.forEach(function(p){ h.push('<li>'+p+'</li>'); });
    h.push('</ul></div>');
  }
  h.push('</div>');
  h.push('<div class="row mt"><button class="btn wide" onclick="markRead(\''+tid+'\')">'+(S.notesRead[tid]?"متعلّم كمقروء":"علّم كمقروء")+'</button></div>');
  h.push('<div class="sig"><span class="sig-m">'+icArch()+'</span><span>Mind Palace</span></div>');
  $("view-subjects").innerHTML = h.join("");
  window.scrollTo(0,0);
}
function markRead(tid){
  S.notesRead[tid] = !S.notesRead[tid]; addXp(S.notesRead[tid]?5:0); save();
  toast(S.notesRead[tid]? "متعلّم كمقروء" : "اتشال التعلم");
  openTopic(tid);
}

/* ===================== the game layer =====================
   One layer for the whole app: level, xp bar, a seven day strip,
   two quests that reset each day, and badges for real milestones.
   It draws only with the pieces the app already has: .card, .row,
   .bar, .tag, .dot, .mut and the theme variables. No new look.
   ========================================================== */
const GAME = (function(){
  const STEP = 250;                      /* xp per level */
  const TITLES = ["مبتدئ","دارس","مداوم","متمكّن","خبير","أستاذ","أسطورة"];
  const QUESTS = [
    {id:"q20", t:"حل ٢٠ سؤال النهاردة", need:20, xp:50, of:function(d){ return d.answered; }},
    {id:"s5",  t:"٥ صح على التوالي",     need:5,  xp:40, of:function(d){ return d.best; }}
  ];
  const BADGES = [
    {id:"b10",  t:"أول ١٠ أسئلة",     ic:"target"},
    {id:"b100", t:"١٠٠ سؤال",         ic:"book"},
    {id:"bs5",  t:"٥ صح على التوالي", ic:"flame"},
    {id:"bper", t:"جلسة كاملة صح",    ic:"trophy"},
    {id:"bd5",  t:"٥ أيام متواصلة",   ic:"clock"},
    {id:"bl5",  t:"المستوى ٥",        ic:"star"}
  ];

  function xp(){ return S.xp || 0; }
  function level(){
    const n = Math.floor(xp() / STEP) + 1;
    return {n:n, into: xp() % STEP, need:STEP, title:TITLES[Math.min(n-1, TITLES.length-1)]};
  }
  function dkey(offset){
    const d = new Date(); d.setDate(d.getDate() - (offset||0));
    return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
  }
  function day(){
    const k = dkey(0);
    if(!S.quests || S.quests.d !== k){ S.quests = {d:k, answered:0, best:0, done:{}}; }
    return S.quests;
  }
  function questRows(){
    const d = day();
    return QUESTS.map(function(q){
      const v = Math.min(q.of(d), q.need);
      return {id:q.id, t:q.t, v:v, need:q.need, xp:q.xp, done:!!d.done[q.id], pct:Math.round(v/q.need*100)};
    });
  }
  function strip(days){
    const out = [];
    for(let i=(days||7)-1;i>=0;i--){
      const k = dkey(i);
      out.push({k:k, on:(S.days && S.days[k]) ? S.days[k] : 0,
                label:["أحد","اثن","ثلا","أرب","خمي","جمع","سبت"][new Date(k+"T12:00:00").getDay()]});
    }
    return out;
  }
  function earned(id){ return !!(S.ach && S.ach[id]); }
  function award(id){
    if(earned(id)) return;
    if(!S.ach) S.ach = {};
    S.ach[id] = Date.now();
    const b = BADGES.filter(function(x){ return x.id === id; })[0];
    if(b){
      if(window.MOMENT) MOMENT.pop("badge", "شارة جديدة", b.t);
      else if(typeof toast === "function") toast("شارة جديدة: " + b.t);
    }
    if(typeof fx === "function") fx("unlock");
    save();
  }
  function checkBadges(){
    const seen = Object.keys(S.seenQ || {}).length;
    if(seen >= 10) award("b10");
    if(seen >= 100) award("b100");
    if(level().n >= 5) award("bl5");
    if((S.streak||0) >= 5) award("bs5");
    let run = 0, best = 0;
    for(let i=0;i<14;i++){ if((S.days||{})[dkey(i)]){ run++; best = Math.max(best, run); } else run = 0; }
    if(best >= 5) award("bd5");
  }
  function afterAnswer(good, streak){
    const d = day();
    d.answered++;
    if(good && streak > d.best) d.best = streak;
    if(good && streak >= 5) award("bs5");
    QUESTS.forEach(function(q){
      if(!d.done[q.id] && q.of(d) >= q.need){
        d.done[q.id] = 1;
        S.xp = (S.xp||0) + q.xp;
        if(window.MOMENT) MOMENT.pop("quest", "مهمة خلصت · +" + q.xp + " XP", q.t);
        else if(typeof toast === "function") toast("مهمة خلصت: " + q.t + " · +" + q.xp + " XP");
        if(typeof fx === "function") fx("unlock");
      }
    });
    checkBadges();
    save();
  }
  function afterSet(pct){
    if(pct === 100) award("bper");
    checkBadges();
  }

  /* ---------- markup, built from what the app already has ---------- */
  function bar(width, extra){
    return '<div class="bar' + (extra||'') + '"><i style="width:' + width + '%"></i></div>';
  }
  function pill(){
    const L = level();
    return '<span class="tag amb xpchip2" style="white-space:nowrap">'
      + '<span class="x1">المستوى ' + aD(L.n) + '</span>'
      + (xp() ? '<span class="x2">' + aD(xp()) + ' نقطة</span>' : '') + '</span>';
  }
  function dots(){
    return strip(7).map(function(d){
      return '<span class="mut2" style="font-size:9.5px;text-align:center;flex:1">' + d.label +
             '<br><span style="display:inline-block;width:7px;height:7px;border-radius:50%;margin-top:4px;' +
             (d.on ? 'background:var(--teal)' : 'background:var(--line)') + '"></span></span>';
    }).join("");
  }
  /* one compact line, for the top of the bank, the library and the section cards */
  function stripBar(){
    const L = level();
    return '<div class="row mb" style="gap:8px;align-items:center">'
      + pill()
      + '<div class="grow">' + bar(Math.round(L.into / L.need * 100)) + '</div>'
      + '</div>';
  }
  function card(){
    const L = level();
    const pct = Math.round(L.into / L.need * 100);
    const qs = questRows();
    const h = [];
    h.push('<div class="card">');
    h.push('<div class="row" style="justify-content:space-between;align-items:center"><div><div style="font-weight:800;font-size:15px">المستوى ' + aD(L.n) + ' · ' + L.title + '</div><div class="mut2" style="font-size:12px">' + frac(L.into, L.need) + ' XP للمستوى اللي بعده</div></div><span class="tag amb ltr" dir="ltr">' + xp() + ' XP</span></div>');
    h.push(bar(pct, ' mt'));
    h.push('<div class="row mt" style="gap:4px">' + dots() + '</div>');
    qs.forEach(function(q){
      h.push('<div class="row mt" style="justify-content:space-between;align-items:center"><span class="mut" style="font-size:12.5px">' + (q.done ? "✔ " : "") + q.t + '</span><span class="mut2 ltr" dir="ltr" style="font-size:11.5px">' + q.v + '/' + q.need + ' · +' + q.xp + ' XP</span></div>');
      h.push(bar(q.pct));
    });
    h.push('<div class="row mt" style="gap:6px;flex-wrap:wrap">' + BADGES.map(function(b){
      return '<span class="tag' + (earned(b.id) ? ' amb' : '') + '" title="' + b.t + '" style="' + (earned(b.id) ? '' : 'opacity:.35') + '">' + (typeof ic === "function" ? ic(b.ic, "sm") : "") + ' ' + b.t + '</span>';
    }).join("") + '</div>');
    h.push('</div>');
    return h.join("");
  }
  return {xp:xp, level:level, day:day, questRows:questRows, strip:strip, card:card, stripBar:stripBar, bar:bar, pill:pill,
          afterAnswer:afterAnswer, afterSet:afterSet, checkBadges:checkBadges, BADGES:BADGES, earned:earned};
})();
try{ window.GAME = GAME; }catch(e){}

/* ===================== quiz engine ===================== */
const BYID = {}; ALLQ.forEach(function(q){ BYID[q.id] = q; });
/* the sweep items live outside ALLQ but still need a lookup, or a sweep set
   would open on a question it cannot find and finish itself as 0 of N */
try{ Object.keys(BANK).forEach(function(sid){ (BANK[sid]||[]).forEach(function(q){ BYID[q.id] = q; }); }); }catch(e){}
/* the mid-exam models are bank-shaped questions too, so a sitting scores, saves
   its mistakes and reviews with the same page line as any other session */
try{ (typeof MID_EXAMS !== "undefined" ? MID_EXAMS : []).forEach(function(m){ (m.items||[]).forEach(function(q){ BYID[q.id] = q; }); }); }catch(e){}
try{ Object.keys(typeof MID_Q !== "undefined" ? MID_Q : {}).forEach(function(id){ BYID[id] = MID_Q[id]; }); }catch(e){}
try{ (typeof MID_PAST !== "undefined" ? MID_PAST.groups : []).forEach(function(g){ (g.qs||[]).forEach(function(q){ BYID[q.id] = q; }); }); }catch(e){}
let QZ = null;

/* ---- the running session is part of the saved progress, not just memory ---- */
/* An exam is a sitting, not a session: it keeps its own record so leaving the page,
   closing the tab or opening another set cannot take it away. The clock is paused
   at the moment he leaves and handed back at the same value when he returns. */
function examLeft(){ return QZ ? Math.max(0, (QZ.limit||0) - (Date.now() - QZ.t0)) : 0; }
function examState(key){ return (S.exams && key) ? (S.exams[key] || null) : null; }
function dropExam(key, quiet){
  if(!S.exams || !key || !S.exams[key]) return;
  delete S.exams[key];
  if(!quiet) save();
}
function saveExam(){
  if(!QZ || QZ.mode !== "exam" || !QZ.key) return;
  const answered = Object.keys(QZ.done || {}).length;
  /* an exam he never touched is not a sitting he can lose */
  if(!answered){ dropExam(QZ.key, true); return; }
  if(!S.exams) S.exams = {};
  S.exams[QZ.key] = {ids:QZ.ids.slice(), i:QZ.i, done:QZ.done, flags:QZ.flags||{},
                     picked:(QZ.picked===undefined?null:QZ.picked), limit:QZ.limit||0,
                     left:examLeft(), title:QZ.title, sid:QZ.sid||"", at:Date.now()};
}
function mmss(ms){
  const t = Math.max(0, Math.floor((ms||0)/1000));
  const m = Math.floor(t/60), s2 = t % 60;
  return m + ":" + (s2 < 10 ? "0" : "") + s2;
}
function resumeExam(key){
  const e = examState(key); if(!e) return false;
  const ids = (e.ids||[]).filter(function(id){ return !!BYID[id]; });
  if(!ids.length){ dropExam(key); return false; }
  QZ = {ids:ids, i:Math.max(0, Math.min(e.i||0, ids.length-1)), ok:0, mode:"exam", title:e.title||"امتحان",
        picked:(e.picked===undefined?null:e.picked), locked:false, t0:Date.now(),
        limit:Math.max(60000, e.left||0), done:e.done||{}, seen:{}, backTo:null,
        key:key, keyed:sittingKeyed(key), sid:e.sid||("s"+Date.now().toString(36)), flags:e.flags||{}};
  recount(); saveQZ(); go("quiz"); return true;
}
function askResume(key, label, st){
  const answered = Object.keys(st.done||{}).length;
  const at = Math.min((st.i||0)+1, st.ids.length);
  openModal('<h3 style="font-size:16px">'+esc(label)+' لسه مفتوح</h3>'
    + '<p class="mut" style="font-size:13.5px">وقفت عند سؤال '+aD(at)+' من '+aD(st.ids.length)
    + ' · '+aD(answered)+' محلول · فاضل <bdi dir="ltr">'+mmss(st.left)+'</bdi></p>'
    + '<div class="row wrap mt"><button class="btn grow" onclick="closeModal()">رجوع</button>'
    + '<button class="btn grow" onclick="closeModal();startFresh(\''+key+'\')">من الأول</button>'
    + '<button class="btn primary grow" onclick="closeModal();resumeExam(\''+key+'\')">كمّل</button></div>');
}
function saveQZ(){
  if(!QZ){ return; }
  saveExam();
  S.quiz = {ids:QZ.ids.slice(), i:QZ.i, ok:QZ.ok, mode:QZ.mode, title:QZ.title,
            done:QZ.done, picked:(QZ.picked===undefined?null:QZ.picked), locked:!!QZ.locked,
            t0:QZ.t0, limit:QZ.limit||0, backTo:QZ.backTo||null, sid:QZ.sid||"",
            flags:QZ.flags||{}, key:QZ.key||null, list:!!QZ.list};
  /* every set he opens keeps its own place: opening a subject again lands on the
     question he stopped at, not on the first one */
  if(QZ.key && QZ.mode !== "exam"){
    if(!S.runs) S.runs = {};
    S.runs[QZ.key] = {ids:QZ.ids.slice(), i:QZ.i, ok:QZ.ok, mode:QZ.mode, title:QZ.title,
                      done:QZ.done, t0:QZ.t0, backTo:QZ.backTo||null, at:Date.now()};
  }
  save();
}
function restoreQZ(){
  const z = S.quiz;
  if(!z || !z.ids || !z.ids.length) return false;
  if(z.i >= z.ids.length){ S.quiz = null; return false; }
  QZ = {ids:z.ids.slice(), i:z.i||0, ok:z.ok||0, mode:z.mode||"practice", title:z.title||"جلسة",
        picked:(z.picked===undefined?null:z.picked), locked:!!z.locked, t0:z.t0||Date.now(),
        limit:z.limit||0, done:z.done||{}, seen:{}, backTo:z.backTo||null, sid:z.sid||"",
        flags:z.flags||{}, key:z.key||null, keyed:sittingKeyed(z.key), list:!!z.list};
  return true;
}
function resumeQZ(){
  if(!whenBank(function(){ resumeQZ(); })) return;
  if(restoreQZ()){ go("quiz"); return true; }
  return false;
}
function dropQZ(){ S.quiz = null; save(); }

/* ---------- per-set resume: what he stopped at, inside each set ---------- */
function runInfo(key){
  const z = (S.runs||{})[key];
  if(!z || !z.ids || !z.ids.length) return null;
  if(z.i >= z.ids.length) return null;
  return {i:z.i||0, n:z.ids.length, title:z.title||"جلسة"};
}
function resumeRun(key){
  if(!whenBank(function(){ resumeRun(key); })) return;
  const z = (S.runs||{})[key];
  if(!z || !z.ids || !z.ids.length) return false;
  const ids = z.ids.filter(function(id){ return !!BYID[id]; });
  if(!ids.length) return false;
  const i = Math.max(0, Math.min(z.i||0, ids.length-1));
  QZ = {ids:ids, i:i, ok:z.ok||0, mode:z.mode||"practice", title:z.title||"جلسة",
        picked:null, locked:false, t0:z.t0||Date.now(), limit:z.limit||0,
        done:z.done||{}, seen:{}, backTo:z.backTo||null, key:key, sid:z.sid||("s"+Date.now().toString(36)),
        flags:z.flags||{}, list:!!z.list};
  saveQZ(); go("quiz"); return true;
}
function clearRun(key){ if(key && S.runs && S.runs[key]){ delete S.runs[key]; save(); } }
function startRun(ids, title, mode, key){ clearRun(key); startQuiz(ids, title, mode, key); }

function pickN(arr, n){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; }
  return a.slice(0, n);
}
function unseenFirst(list){
  const un = list.filter(function(q){ return !S.seenQ[q.id]; });
  const rest = list.filter(function(q){ return S.seenQ[q.id]; });
  return un.concat(rest);
}
function pickUnseen(list, n){
  /* the unattempted come first and stay first: the old path shuffled the two
     piles together again, so a "new" session could be mostly questions he had
     already done. Top up with seen ones only when the unseen run out. */
  const un = pickN(list.filter(function(q){ return !S.seenQ[q.id]; }), n);
  if(un.length >= n) return un;
  const rest = pickN(list.filter(function(q){ return S.seenQ[q.id]; }), n - un.length);
  return un.concat(rest);
}
function startDaily(){
  if(!whenBank(function(){ startDaily(); })) return;
  startQuiz(pickUnseen(ALLQ, 20).map(function(q){ return q.id; }), "جلسة النهاردة", "practice");
}
function quizSubject(sid){
  if(!whenBank(function(){ quizSubject(sid); })) return;
  if(!(BANK[sid]||[]).length){ toast("أسئلة المادة دي لسه بتتترجم للإنجليزي"); return; }
  startRun(pickUnseen((BANK[sid]||[]).filter(function(q){ return !q.sweep; }), 15).map(function(q){return q.id;}), "أسئلة "+SUB(sid).name, "practice", "subj:"+sid);
}
function quizTopic(tid, fresh){
  if(!whenBank(function(){ quizTopic(tid, fresh); })) return;
  const key = "topic:" + tid;
  if(!fresh && resumeRun(key)) return;
  const l = qsByTopic(tid);
  startRun(l.map(function(q){return q.id;}), TOPICS[tid].t, "practice", key);
}
function startElapsed(){
  clearInterval(window._qe);
  window._qe = setInterval(function(){
    const el = $("qElapsed"); if(!el || !QZ) return;
    const s = Math.floor((Date.now() - QZ.t0)/1000);
    el.textContent = Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
  }, 1000);
}
function rememberQ(qid){ if(qid && S.lastQ !== qid){ S.lastQ = qid; save(); } }
function pageLine(q){
  if(!q) return "";
  if(q.src) return q.src;
  if(q.page) return (SUB(q.s).name||"Book")+", p. "+q.page;
  return "";
}
function mistakesList(){
  /* open mistakes only: one he answered right later is resolved, and it stays in
     the record with the date it was fixed instead of vanishing */
  return AN.mistakes(S, BYID).filter(function(r){ return r.open; }).map(function(r){
    return {id:r.id, q:r.q, m:r.m};
  });
}
function mistakesResolved(){
  return AN.mistakes(S, BYID).filter(function(r){ return !r.open; });
}
/* Mistakes are reviewed where they were made: a sitting, a model or a section
   opens its own mistakes, while the whole platform's mistakes stay a place of
   their own that he reaches deliberately. */
var MIST_SCOPE = null, MIST_KEEP = false;
function openMistakes(scope){
  if(!whenBank(function(){ openMistakes(scope); })) return;
  MIST_SCOPE = scope || null; MIST_KEEP = true;
  try{ MIST_SHOW = 15; }catch(e){}
  go("mistakes");
}
function mistakesInScope(){
  const rows = mistakesList();
  if(!MIST_SCOPE || !MIST_SCOPE.ids) return rows;
  return rows.filter(function(r){ return !!MIST_SCOPE.ids[r.q.id]; });
}
function midScope(){
  const ids = {};
  (typeof MID_EXAMS !== "undefined" ? MID_EXAMS : []).forEach(function(m){
    midIds(m).forEach(function(id){ ids[id] = 1; });
  });
  return {ids:ids, title:"أخطاء النماذج"};
}
function startMistakes(){
  if(!whenBank(function(){ startMistakes(); })) return;
  const rows = mistakesInScope();
  if(!rows.length){ toast(MIST_SCOPE ? "مفيش أخطاء في اللي خلصته ده" : "مفيش أخطاء مسجّلة"); return; }
  if(!window.MID_KEYS_READY && rows.some(function(r){ return r.q && typeof r.q.a !== "number"; })){
    loadMidKeys(startMistakes); return;
  }
  startQuiz(rows.map(function(r){ return r.id; }), (MIST_SCOPE ? MIST_SCOPE.title : "الأخطاء"), "practice");
}
function renderMistakes(){
  const box = $("view-mistakes"); if(!box) return;
  const rows = mistakesList();
  const h = [];
  h.push('<div class="sechead"><h3>الأخطاء</h3><span class="mut2" style="font-size:12px">'+rows.length+' سؤال</span></div>');
  if(!rows.length){
    h.push('<div class="card center"><div class="mist-empty">'+ic("check","sm")+'</div><div style="font-weight:800;font-size:15px">مفيش أخطاء لحد دلوقتي</div><div class="mut" style="font-size:13px;margin-top:6px;line-height:1.6">كل سؤال تغلط فيه بيتسجّل هنا لوحده، ومعاه صفحته والاختيار اللي اخترته. أول ما تغلط في سؤال هتلاقيه مستنيك هنا.</div><button class="btn mt" onclick="go(\'quiz\')">ارجع لبنك الأسئلة</button></div>');
  } else {
    h.push('<div class="card tight"><div class="spread"><div><div style="font-weight:800;font-size:15px">مراجعة الأخطاء</div><div class="mut2" style="font-size:12.5px;margin-top:2px">'+rows.length+' سؤال · اللي غلطت فيه أكتر بييجي الأول · الصح بيتشال لوحده</div></div><button class="btn primary sm" onclick="startMistakes()">ابدأ</button></div></div>');
    rows.forEach(function(r){
      const q = r.q, m = r.m;
      const sec = m.sec || (TOPICS[q.t]||{}).t || "";
      const page = m.page || pageLine(q);
      const picked = (m.pick != null && q.o[m.pick]) ? q.o[m.pick] : "";
      const times = m.n || 1;
      h.push('<div class="card tight mistrow">');
      h.push('<div class="mist-top"><span class="tag '+tagColor(q.s)+'">'+esc(SUB(q.s).name)+'</span>'+(times>1?'<span class="tag amb ltr" dir="ltr">×'+times+'</span>':'')+'</div>');
      h.push('<div class="mist-q">'+esc(q.q)+'</div>');
      if(picked) h.push('<div class="mist-pick"><span class="mi">'+ic("close","sm")+'</span><span>'+esc(picked)+'</span></div>');
      if(typeof q.a === "number") h.push('<div class="mist-key"><span class="mi">'+ic("check","sm")+'</span><span>'+esc(q.o[q.a])+'</span></div>');
      if(sec) h.push('<div class="mist-sec">'+esc(sec)+'</div>');
      if(page) h.push('<div class="mist-page ltr" dir="ltr">'+esc(page)+'</div>');
      if(q.quote) h.push(quoteHtml(q));
      h.push('</div>');
    });
  }
  box.innerHTML = h.join("");
}
function examMeta(){ return {n:25, minutes:20}; }
function sweepIds(sid){ return (BANK[sid]||[]).filter(function(q){ return !!q.sweep; }).map(function(q){ return q.id; }); }
function startSweep(sid, part){
  if(!whenBank(function(){ startSweep(sid, part); })) return;
  var all = sweepIds(sid);
  if(!all.length){ toast("مفيش مراجعة شاملة للمادة دي"); return; }
  /* handout order, first lecture then second, never shuffled */
  if(part === 1) all = all.slice(0, 82);
  if(part === 2) all = all.slice(82);
  startQuiz(all, "مراجعة شاملة · " + SUB(sid).name + (part ? (" · محاضرة " + part) : ""), "practice", "sweep:" + sid + (part||""));
}
/* histology is two lectures and stays two: each has its own bank and its own sweep,
   and nothing pools them. The page decides which lecture an item belongs to. */
let HISTO_OPEN = false;
function toggleHisto(){ HISTO_OPEN = !HISTO_OPEN; renderQuiz(); }
function lectureIds(lec){
  return (BANK.histo || []).filter(function(q){
    if(q.sweep) return false;
    return lec === 1 ? (q.page <= 29) : (q.page >= 30);
  }).map(function(q){ return q.id; });
}
function sweepIdsLec(lec){
  return (BANK.histo || []).filter(function(q){
    if(!q.sweep) return false;
    return lec === 1 ? (q.page <= 29) : (q.page >= 30);
  }).map(function(q){ return q.id; });
}
function startLecture(lec){
  if(!whenBank(function(){ startLecture(lec); })) return;
  const ids = lectureIds(lec);
  if(!ids.length){ toast("مفيش أسئلة في المحاضرة دي"); return; }
  startQuiz(pickN(ids, ids.length), "Histology · محاضرة " + lec, "practice", "lec:h" + lec);
}
function startSweepLec(lec){
  if(!whenBank(function(){ startSweepLec(lec); })) return;
  const ids = sweepIdsLec(lec);
  if(!ids.length){ toast("مفيش مراجعة شاملة للمحاضرة دي"); return; }
  startQuiz(ids, "مراجعة شاملة · Histology · محاضرة " + lec, "practice", "sweep:h" + lec);
}
function startExam(){
  if(!whenBank(function(){ startExam(); })) return;
  const m = examMeta();
  startQuiz(pickN(ALLQ, m.n).map(function(q){return q.id;}), "امتحان محاكاة", "exam", null, m.minutes*60000);
}
function startQuiz(ids, title, mode, key, limitMs){
  if(!whenBank(function(){ startQuiz(ids, title, mode, key, limitMs); })) return;
  if(!ids || !ids.length){ toast("مفيش أسئلة كفاية"); return; }
  /* a question can reach a session twice (mistakes, favourites, a mixed pick).
     One row per question, or the score and the counts both double. */
  ids = ids.filter(function(v, i, a){ return a.indexOf(v) === i; });
  QZ = {ids:ids, i:0, ok:0, mode:mode||"practice", title:title||"جلسة", picked:null, locked:false, t0:Date.now(), limit: mode==="exam"? (limitMs || ids.length*66*1000) : 0, done:{}, seen:{}, backTo:(typeof PICK !== "undefined" && PICK.sid) ? PICK.sid : null, key:key||null, keyed:sittingKeyed(key),
        sid: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2,6), flags:{}, choose:true,
        list: (S.solveMode === "list")};
  saveQZ();
  go("quiz");
}
function renderQuiz(){
  const box = $("view-quiz");
  if(window.MODE_PANEL && typeof renderModes === "function"){ renderModes(); return; }
  if(!QZ){
    const h = [];
    h.push('<div class="dhead"><h1 class="dh-t">بنك الأسئلة</h1><p class="dh-s">'+aCount(ALLQ.length,"سؤال","سؤالين","أسئلة","سؤال")+' في '+aD(SUBJECTS.length)+' مواد، وشرح تحت كل سؤال.</p></div>');

    /* mid exams: five fixed sittings, above the random mock */
    const _midReady = (typeof MID_EXAMS !== "undefined") ? MID_EXAMS.filter(function(m){ return m.ready; }) : [];
    if(_midReady.length){
      const _mb = (S.midBest || {});
      const _done = _midReady.filter(function(m){ return _mb["mid:"+m.n]; }).length;
      h.push('<div class="dcont"><div class="k">امتحانات الميد</div>'
        + '<div class="t">'+aCount(_midReady.length,"نموذج","نموذجين","نماذج","نموذج")+' · '+aD(40)+' سؤال · تصحيح ومراجعة في الآخر</div>'
        + '<button class="go" onclick="go(\'mid\')"><span class="go-i">'+ic("continue","sm")+'</span>'+(_done ? 'كمّل ('+aD(_done)+' من '+aD(_midReady.length)+')' : 'افتح النماذج')+'</button></div>');
    }

    /* the one bold block on this screen */
    const em = examMeta();
    h.push('<div class="dcont"><div class="k">امتحان تجريبي</div>'
      + '<div class="t">'+aCount(em.n,"سؤال","سؤالين","أسئلة","سؤال")+' · '+aD(em.minutes)+' دقيقة · التصحيح في الآخر</div>'
      + '<button class="go" onclick="startExam()"><span class="go-i">'+ic("continue","sm")+'</span>ابدأ الامتحان</button></div>');

    /* the finder, above the list it filters */
    h.push('<div class="sec qfind"><input class="qfin" id="qSearch" dir="auto" oninput="searchBank(this.value)" placeholder="دوّر في '+aD(ALLQ.length)+' سؤال" autocomplete="off"><div id="searchOut"></div></div>');

    /* every subject on one ruled list: the row is the action */
    h.push('<div class="sec"><div class="sec-h"><h2>المواد</h2><span class="meta">محلول من كل مادة</span></div>');
    SUBJECTS.forEach(function(s2){
      if(s2.id === "histo"){
        const i1 = lectureIds(1), i2 = lectureIds(2);
        const all = i1.concat(i2);
        const seenAll = all.filter(function(id){ return S.seenQ[id]; }).length;
        const pctAll = all.length ? Math.round(seenAll / all.length * 100) : 0;
        h.push('<button class="drow" onclick="toggleHisto()">'
          + '<span class="line"><span class="n">Histology</span><span class="p"><bdi dir="ltr">'+aP(pctAll)+'</bdi></span></span>'
          + '<span class="pbar" style="--f:'+pctAll+'%"></span>'
          + '<span class="sub">'+aD(seenAll)+' من '+aD(all.length)+' سؤال · محاضرتين</span></button>');
        if(HISTO_OPEN){
          [1, 2].forEach(function(lec){
            const ids = lectureIds(lec);
            const seen = ids.filter(function(id){ return S.seenQ[id]; }).length;
            const pct = ids.length ? Math.round(seen / ids.length * 100) : 0;
            const pages = lec === 1 ? "22-29" : "30-34";
            h.push('<button class="drow drow-sub" onclick="startLecture('+lec+')">'
              + '<span class="line"><span class="n">محاضرة '+aD(lec)+'</span><span class="p"><bdi dir="ltr">'+aP(pct)+'</bdi></span></span>'
              + '<span class="pbar" style="--f:'+pct+'%"></span>'
              + '<span class="sub">ص. <bdi dir="ltr">'+pages+'</bdi> · '+aD(seen)+' من '+aD(ids.length)+' سؤال</span></button>');
          });
        }
        return;
      }
      const b = (BANK[s2.id] || []).filter(function(q2){ return !q2.sweep; });
      const seen = b.filter(function(q2){ return S.seenQ[q2.id]; }).length;
      const pct = b.length ? Math.round(seen / b.length * 100) : 0;
      h.push('<button class="drow'+(b.length ? '' : ' drow-empty')+'" onclick="openSubject(\''+s2.id+'\')">'
        + '<span class="line"><span class="n">'+esc(s2.name)+'</span><span class="p"><bdi dir="ltr">'+(b.length ? aP(pct) : '—')+'</bdi></span></span>'
        + (b.length ? '<span class="pbar" style="--f:'+pct+'%"></span>' : '')
        + '<span class="sub">'+(b.length ? aD(seen)+' من '+aD(b.length)+' سؤال' : 'الأسئلة جاية')+'</span></button>');
    });
    h.push('</div>');

    /* the rest: ruled rows, one shape */
    h.push('<div class="sec"><div class="sec-h"><h2>جلسات وبنوك</h2></div>');
    if(S.quiz && S.quiz.ids && S.quiz.i < S.quiz.ids.length){
      const z = S.quiz;
      h.push('<button class="drow" onclick="resumeQuestion()"><span class="line"><span class="n">كمّل جلستك</span><span class="p">'+frac((z.i||0)+1,z.ids.length)+'</span></span>'
        + '<span class="sub">'+esc(z.title||"جلسة")+'</span></button>');
    }
    if(S.lastReview && S.lastReview.ids && S.lastReview.ids.length){
      const lr = S.lastReview;
      const lrOk = lr.ids.filter(function(id){ const q2 = BYID[id]; return q2 && lr.picks && lr.picks[id] === q2.a; }).length;
      h.push('<button class="drow" onclick="openLastReview()"><span class="line"><span class="n">مراجعة آخر جلسة</span><span class="p">'+frac(lrOk,lr.ids.length)+'</span></span>'
        + '<span class="sub">'+esc(lr.title||"جلسة")+' · سبب تحت كل اختيار</span></button>');
    }
    h.push('<button class="drow" onclick="startRandom()"><span class="line"><span class="n">كل الأسئلة</span><span class="p">'+aD(ALLQ.length)+'</span></span>'
      + '<span class="sub">عشوائي من كل المواد</span></button>');
    h.push('<button class="drow" onclick="startRandom()"><span class="line"><span class="n">اختبار عشوائي</span><span class="p">'+aD(20)+'</span></span>'
      + '<span class="sub">٢٠ سؤال عشوائي من كل المواد'+(S.best?' · أحسن '+aP(S.best):'')+'</span></button>');
    h.push('<button class="drow" onclick="startDaily()"><span class="line"><span class="n">جلسة سريعة</span><span class="p">'+aD(20)+'</span></span>'
      + '<span class="sub">شرح فوري بعد كل سؤال</span></button>');
    const mrows = mistakesList();
    h.push('<button class="drow" onclick="openMistakes()"><span class="line"><span class="n">الأخطاء</span><span class="p">'+aD(mrows.length)+'</span></span>'
      + '<span class="sub">'+(mrows.length ? 'راجعها بصفحتها' : 'مفيش أخطاء مسجّلة')+'</span></button>');
    const favN = Object.keys(S.fav||{}).length;
    if(favN) h.push('<button class="drow" onclick="startFav()"><span class="line"><span class="n">المفضلة</span><span class="p">'+aD(favN)+'</span></span>'
      + '<span class="sub">الأسئلة اللي علّمتها</span></button>');
    h.push('<button class="drow" onclick="go(\'past\')"><span class="line"><span class="n">أسئلة سنين سابقة</span><span class="p">'+(typeof PAST_SCORED!=="undefined"?aD(PAST_SCORED.length):'')+'</span></span>'
      + '<span class="sub">من كتبك، والصح في الآخر</span></button>');
    [1, 2].forEach(function(lec){
      const ids = sweepIdsLec(lec);
      if(!ids.length) return;
      const pages = lec === 1 ? "22-29" : "30-34";
      h.push('<button class="drow" onclick="startSweepLec('+lec+')"><span class="line"><span class="n">مراجعة شاملة · محاضرة '+aD(lec)+'</span><span class="p">'+aD(ids.length)+'</span></span>'
        + '<span class="sub">ص. <bdi dir="ltr">'+pages+'</bdi> · مش جزء من بنك الأسئلة</span></button>');
    });
    h.push('<button class="drow" onclick="openModes()"><span class="line"><span class="n">أوضاع وأفلاتر</span></span>'
      + '<span class="sub">تغطية · نقاط الضعف · مراجعة · تحدّي · مختلط · امتحان مخصص</span></button>');
    h.push('<button class="drow" onclick="openWritten()"><span class="line"><span class="n">أسئلة مقالية</span><span class="p">'+aD(WRITTEN.length)+'</span></span>'
      + '<span class="sub">اكتب وعدّد، وبعدين صحّح</span></button>');
    h.push('</div>');
    h.push('<div class="sig"><span class="sig-m">'+icArch()+'</span><span>Mind Palace</span></div>');
    box.innerHTML = h.join("");
    try{ document.documentElement.classList.remove("qopen"); }catch(e){}
    return;
  }
  if(QZ.choose){ renderQuizChoose(); return; }
  if(QZ.list){ renderQuizList(); return; }
  const q = BYID[QZ.ids[QZ.i]];
  if(!q){ finishQuiz(); return; }
  if(QZ.mode === "exam"){ if(!QZ.qIn) QZ.qIn = {}; if(!QZ.qT0) QZ.qT0 = Date.now(); }
  rememberQ(q.id);
  QZ.seen[q.id] = 1;
  if(QZ.done[q.id]){ QZ.locked = true; QZ.picked = QZ.done[q.id].p; }
  const h = [];
  const _sname = SUB(q.s).name;
  /* a long subject name gets its own size, so the chip shows the whole word
     instead of an ellipsis at phone width */
  h.push('<div class="qhead"><div class="qmeta"><span class="qcount ltr" dir="ltr">'+pairL(aD(QZ.i+1),aD(QZ.ids.length))+'</span>'+(QZ.mode==="exam"?'<span class="timer" id="qTimer">--:--</span>':'')+'<span class="tag '+tagColor(q.s)+(_sname.length > 8 ? ' tag-long' : '')+'"'+(_sname.length > 8 ? ' style="font-size:9px !important;letter-spacing:.02em !important;padding:3px 6px !important;max-width:138px !important;line-height:1.45 !important"' : '')+'>'+_sname+'</span></div>');
  h.push('<div class="row" style="gap:6px"><button class="iconbtn" onclick="exitQuiz()" title="خروج">'+ic('exit','sm')+'</button>');
  h.push('<button class="iconbtn" onclick="openMap()" title="خريطة الأسئلة">'+ic('grid','sm')+'</button>');
  h.push('<button class="btn sm lqswitch" onclick="setSolveMode(\'list\')" title="كل الأسئلة تحت بعض">كلهم</button>');
  if(QZ.i>0) h.push('<button class="iconbtn" onclick="prevQ()" title="السؤال اللي قبله">'+ic('back','sm')+'</button>');
  h.push('<button class="iconbtn" onclick="toggleFav(\''+q.id+'\')" title="المفضلة">'+ic((S.fav&&S.fav[q.id])?'star':'starOff','sm')+'</button>');
  h.push('<button class="iconbtn flagbtn'+((QZ.flags&&QZ.flags[q.id])?' on':'')+'" onclick="toggleFlag()" title="علّم السؤال للرجوع له">'+ic('flag','sm')+'</button></div></div>');
  h.push('<div class="pbar qprog" style="--f:'+Math.round((QZ.i)/QZ.ids.length*100)+'%" role="img" aria-label="السؤال '+aD(QZ.i+1)+' من '+aD(QZ.ids.length)+'"></div>');
  if(window.GAME){ var _L=GAME.level();
    h.push('<div class="xprow"><span class="xpchip xpchip2" id="xpChip"><span class="x1">المستوى '+aD(_L.n)+'</span>'+(S.xp ? '<span class="x2">'+aD(S.xp)+' نقطة</span>' : '')+'</span>'
      +'<div class="grow"><div class="bar xpbar"><i id="xpFill" style="width:'+Math.round(_L.into/_L.need*100)+'%"></i></div></div></div>');
    try{ if(window.MOMENT){ setTimeout(function(){ MOMENT.xpTo(S.xp||0); }, 30); } }catch(e){} }
  if(q.past && q.tag) h.push('<div class="qpasttag"><span class="tag amb ltr" dir="ltr">'+esc(q.tag)+'</span></div>');
  h.push('<div class="qstem">'+esc(q.q)+'</div>');
  if(!QZ.keyed && S.seenQ && S.seenQ[q.id]) h.push('<div class="qprior">'+priorPill(q)+'</div>');
  q.o.forEach(function(opt, idx){
    let cls = "opt";
    if(QZ.locked && QZ.keyed){
      if(idx === QZ.picked) cls += " pick";
    } else if(QZ.locked){
      if(idx === q.a) cls += " correct";
      else if(idx === QZ.picked) cls += " wrong";
      else cls += " dim";
    }
    h.push('<button class="'+cls+'" onclick="answer('+idx+')"><span class="k">'+["A","B","C","D","E"][idx]+'</span><span>'+esc(opt)+'</span></button>');
  });
  if(QZ.locked && QZ.mode !== "exam"){
    const good = QZ.picked === q.a;
    let whyHtml = "";
    if(q.why && q.why.length){
      whyHtml = '<ul class="why">' + q.why.map(function(w,i){
        if(i === q.a) return "";
        return '<li><b>'+esc(q.o[i])+'</b> — '+esc(w)+'</li>';
      }).join("") + '</ul>';
    }
    h.push('<div class="expl'+(good?"":" bad")+'"><div class="h">'+(good?ic("check","sm")+' <span class="lbl">صح</span>':ic("check","sm")+' <span class="lbl">الإجابة الصح:</span> <bdi class="ans" dir="ltr">'+esc(q.o[q.a])+'</bdi>')+'</div>'+(q.src?'<div class="expl-page">'+esc(q.src)+'</div>':(q.page?'<div class="expl-page">'+esc(SUB(q.s).name)+', p. '+q.page+'</div>':''))+quoteHtml(q)+bidiRuns(q.e||"")+whyHtml+'</div>');
    var _tut = (typeof FEATURES !== "undefined" && FEATURES.ai);
    h.push('<div class="qfoot"><button class="btn primary '+(_tut?"grow":"wide")+'" onclick="nextQ()">'+(QZ.i+1>=QZ.ids.length?"النتيجة":"السؤال اللي بعده")+'</button>'+(_tut?'<button class="btn sm" onclick="askAIQuestion()">'+ic('bot','sm')+' اشرحلي</button>':'')+'</div>');
  } else if(QZ.locked){
    h.push('<div class="qfoot"><button class="btn primary wide" onclick="nextQ()">'+(QZ.i+1>=QZ.ids.length?"سلّم الامتحان":"التالي")+'</button></div>');
  }
  if(QZ.mode === "exam"){
    var _left = QZ.ids.filter(function(id){ return !QZ.done[id]; }).length;
    h.push('<div class="row mt"><button class="btn wide" onclick="submitExam()">تسليم الامتحان · ' + frac(QZ.ids.length - _left, QZ.ids.length) + ' محلول</button></div>');
  }
  box.innerHTML = '<div class="qcard">' + h.join("") + '</div>';
  /* focus mode: the shell reads this class and steps the bar out of the way */
  try{ document.documentElement.classList.add("qopen"); }catch(e){}
  if(QZ.mode === "exam") tickTimer();
}
/* ===================== how he solves: one at a time, or the whole set =====
   Opening a set asks which of the two he wants, and remembers the answer, so the
   next set opens on the chooser with last time's pick marked. Inside a sitting the
   same two words switch it without losing anything: answers, flags, the clock and
   the place in the set all live on the sitting, not on the screen.
   ======================================================================== */
function solveMode(){ return (S.solveMode === "list") ? "list" : "single"; }
function setSolveMode(m){
  const mode = (m === "list") ? "list" : "single";
  S.solveMode = mode;
  if(QZ){ QZ.list = (mode === "list"); QZ.choose = false; saveQZ(); }
  renderQuiz();
  try{ window.scrollTo(0, 0); }catch(e){}
}
function startWithMode(m){
  if(!QZ) return;
  S.solveMode = (m === "list") ? "list" : "single";
  QZ.choose = false; QZ.list = (S.solveMode === "list");
  saveQZ(); renderQuiz();
}
function renderQuizChoose(){
  const box = $("view-quiz");
  const last = solveMode();
  const h = [];
  h.push('<div class="dhead"><h1 class="dh-t">' + esc(QZ.title || "جلسة") + '</h1>'
    + '<p class="dh-s">' + aCount(QZ.ids.length, "سؤال", "سؤالين", "أسئلة", "سؤال")
    + (QZ.mode === "exam" ? ' · ' + aD(Math.round((QZ.limit || 0) / 60000)) + ' دقيقة' : '')
    + ' · إزاي تحب تحل؟</p></div>');
  h.push('<div class="sec">');
  h.push('<button class="drow choose' + (last === "single" ? ' last' : '') + '" onclick="startWithMode(\'single\')">'
    + '<span class="line"><span class="n">سؤال واحد في الصفحة</span>'
    + (last === "single" ? '<span class="tag em">آخر مرة</span>' : '') + '</span>'
    + '<span class="sub">تختار الإجابة، تشوف الصح، وبعدين اللي بعده</span></button>');
  h.push('<button class="drow choose' + (last === "list" ? ' last' : '') + '" onclick="startWithMode(\'list\')">'
    + '<span class="line"><span class="n">كل الأسئلة تحت بعض</span>'
    + (last === "list" ? '<span class="tag em">آخر مرة</span>' : '') + '</span>'
    + '<span class="sub">صفحة واحدة تنزّل فيها وتجاوب بالترتيب</span></button>');
  h.push('</div>');
  h.push('<div class="mut2" style="font-size:12px;margin:10px 2px">تقدر تبدّل بينهم في أي وقت وإنت بتحل، ومكانك وإجاباتك بتفضل زي ما هي.</div>');
  h.push('<div class="row mt"><button class="btn grow" onclick="exitQuiz()">رجوع</button></div>');
  box.innerHTML = h.join("");
  try{ document.documentElement.classList.remove("qopen"); }catch(e){}
}
function qCardHtml(q, i){
  const d = QZ.done[q.id];
  const answered = !!d;
  const showKey = answered && QZ.mode !== "exam";
  const h = [];
  h.push('<div class="qcard listq" id="qc-' + q.id + '">');
  h.push('<div class="lq-top"><span class="qcount ltr" dir="ltr">' + pairL(aD(i + 1), aD(QZ.ids.length)) + '</span>'
    + '<button class="iconbtn flagbtn' + ((QZ.flags && QZ.flags[q.id]) ? ' on' : '') + '" onclick="flagAt(\'' + q.id + '\')" title="علّم السؤال للرجوع له">' + ic('flag','sm') + '</button></div>');
  h.push('<div class="qstem">' + esc(q.q) + '</div>');
  q.o.forEach(function(opt, idx){
    let cls = "opt";
    if(answered){
      if(showKey){ if(idx === q.a) cls += " correct"; else if(idx === d.p) cls += " wrong"; else cls += " dim"; }
      else if(idx === d.p) cls += " pick";
    }
    h.push('<button class="' + cls + '" onclick="answerAt(\'' + q.id + '\',' + idx + ')"><span class="k">' + ["A","B","C","D","E"][idx] + '</span><span>' + esc(opt) + '</span></button>');
  });
  if(showKey){
    const good = d.p === q.a;
    let whyHtml = "";
    if(q.why && q.why.length){
      whyHtml = '<ul class="why">' + q.why.map(function(w, k){
        if(k === q.a) return "";
        return '<li><b>' + esc(q.o[k]) + '</b> — ' + esc(w) + '</li>';
      }).join("") + '</ul>';
    }
    h.push('<div class="expl' + (good ? "" : " bad") + '"><div class="h">' + (good ? ic("check","sm") + ' <span class="lbl">صح</span>' : ic("check","sm") + ' <span class="lbl">الإجابة الصح:</span> <bdi class="ans" dir="ltr">' + esc(q.o[q.a]) + '</bdi>') + '</div>'
      + (q.src ? '<div class="expl-page">' + esc(q.src) + '</div>' : (q.page ? '<div class="expl-page">' + esc(SUB(q.s).name) + ', p. ' + q.page + '</div>' : ''))
      + esc(q.e || "") + whyHtml + '</div>');
  }
  h.push('</div>');
  return h.join("");
}
function renderQuizList(){
  const box = $("view-quiz");
  const answeredN = QZ.ids.filter(function(id){ return !!QZ.done[id]; }).length;
  const flaggedN = QZ.ids.filter(function(id){ return QZ.flags && QZ.flags[id]; }).length;
  const h = [];
  h.push('<div class="lqhead">'
    + '<button class="iconbtn" onclick="exitQuiz()" title="خروج">' + ic('exit','sm') + '</button>'
    + '<button class="iconbtn" onclick="openMap()" title="خريطة الأسئلة">' + ic('grid','sm') + '</button>'
    + '<button class="btn sm lqswitch" onclick="setSolveMode(\'single\')" title="سؤال واحد في الصفحة">واحد واحد</button>'
    + '<span class="lqcount" dir="ltr">' + aD(answeredN) + ' / ' + aD(QZ.ids.length) + '</span>'
    + (QZ.mode === "exam" ? '<span class="timer" id="qTimer">--:--</span>' : '')
    + (flaggedN ? '<span class="tag amb">' + aD(flaggedN) + ' معلّم</span>' : '')
    + '</div>');
  h.push('<div class="pbar qprog" style="--f:' + Math.round(answeredN / Math.max(1, QZ.ids.length) * 100) + '%" role="img" aria-label="' + aD(answeredN) + ' من ' + aD(QZ.ids.length) + '"></div>');
  h.push('<div class="lqwrap">');
  QZ.ids.forEach(function(id, i){ const q = BYID[id]; if(q) h.push(qCardHtml(q, i)); });
  h.push('</div>');
  h.push('<div class="qfoot"><button class="btn primary wide" onclick="' + (QZ.mode === "exam" ? 'submitExam()' : 'finishQuiz()') + '">'
    + (QZ.mode === "exam" ? 'تسليم الامتحان · ' + frac(answeredN, QZ.ids.length) + ' محلول' : 'خلّص الجلسة') + '</button></div>');
  box.innerHTML = h.join("");
  try{ document.documentElement.classList.add("qopen"); }catch(e){}
  if(QZ.mode === "exam") tickTimer();
}
function refreshCard(id){
  const el = document.getElementById("qc-" + id);
  if(!el || !QZ) return;
  const i = QZ.ids.indexOf(id);
  const q = BYID[id];
  if(i < 0 || !q) return;
  const tmp = document.createElement("div");
  tmp.innerHTML = qCardHtml(q, i);
  const fresh = tmp.firstElementChild;
  if(!fresh) return;
  el.replaceWith(fresh);
  try{ fresh.scrollIntoView({block:"nearest"}); }catch(e){}
}
function answerAt(id, idx){
  if(!QZ) return;
  const q = BYID[id];
  const i = QZ.ids.indexOf(id);
  if(!q || i < 0) return;
  QZ.i = i;
  if(QZ.mode === "exam"){
    const first = !QZ.done[id];
    const good = idx === q.a;
    QZ.done[id] = {p:idx, ok:good}; QZ.picked = idx;
    if(first) recordAnswer(q, good, idx, true); else remarkAnswer(q, good, idx);
    recount(); saveQZ(); beep(first ? (good ? "ok" : "bad") : "ok");
    refreshCard(id);
    return;
  }
  if(QZ.done[id]) return;                       /* one answer per question, like the single view */
  const good = idx === q.a;
  QZ.done[id] = {p:idx, ok:good}; QZ.picked = idx; QZ.locked = true;
  recordAnswer(q, good, idx);
  recount(); saveQZ(); beep(good ? "ok" : "bad");
  refreshCard(id);
}
function flagAt(id){
  if(!QZ) return;
  if(!QZ.flags) QZ.flags = {};
  if(QZ.flags[id]) delete QZ.flags[id]; else QZ.flags[id] = 1;
  saveQZ(); beep("ok"); refreshCard(id);
}

/* ---------- the small rewards: xp on the spot, a bigger moment on a streak ---------- */
function xpPop(gain){
  try{
    const el = document.createElement('div');
    el.className = 'xpfloat'; el.textContent = '+' + gain + ' XP';
    document.body.appendChild(el);
    setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 950);
    const chip = document.querySelector('.xpchip');
    if(chip){ chip.innerHTML = '<span class="x1">المستوى '+aD(_L.n)+'</span>'+(S.xp ? '<span class="x2">'+aD(S.xp)+' نقطة</span>' : '')+''; chip.classList.add('bump'); setTimeout(function(){ chip.classList.remove('bump'); }, 420); }
  }catch(e){}
  fx('xp');
}
function celebrateStreak(n){
  if(window.MOMENT){ try{ MOMENT.streak(n); return; }catch(e){} }
  try{
    const el = document.createElement('div');
    el.className = 'excbar';
    el.innerHTML = '<b>Excellent</b><span>' + n + ' صح على التوالي</span>';
    document.body.appendChild(el);
    setTimeout(function(){ el.classList.add('out'); }, 1150);
    setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 1650);
  }catch(e){}
  fx('excellent');
}
function priorPill(q){
  const p = (S.seenQ || {})[q.id];
  if(!p) return "";
  return '<span class="tag ' + (p.c ? 'em' : 'rose') + '">' + (p.c ? 'آخر مرة: صح' : 'آخر مرة: غلط') + '</span>';
}
function tagColor(s){ return s==="anat"?"":s==="histo"?"cy":s==="physio"?"em":s==="patho"?"rose":"amb"; }
function recordAnswer(q, good, idx, noXp){
  /* one attempt is recorded once, however many times he moves his answer:
     xp, the subject counters, the seen map and the mistake all belong to the
     attempt, not to every tap on an option */
  if(!noXp){
    if(good){
      QZ.streak = (QZ.streak||0) + 1;
      const gain = 10 + (QZ.streak % 5 === 0 ? 10 : 0);
      S.xp = (S.xp||0) + gain;
      xpPop(gain);
      if(QZ.streak % 5 === 0) celebrateStreak(QZ.streak);
    } else { QZ.streak = 0; }
  }
  try{ if(window.GAME) GAME.afterAnswer(good, QZ.streak||0); }catch(e){}
  try{ if(window.MOMENT) MOMENT.watch(); }catch(e){}
  /* the data layer writes the attempt: one row in the log, the attempt count,
     the latest answer, the mistake record and the day's activity - together,
     so no screen can ever disagree with another about what happened */
  STORE.recordAttempt(S, q, idx, !!good, {
    sid: QZ.sid || "", mode: QZ.mode || "practice", day: todayKey(),
    sec: (TOPICS[q.t]||{}).t || "", page: pageLine(q)
  });
}
function recount(){
  /* the running count is the answer he is holding right now on each question,
     so changing an answer moves the count instead of adding to it */
  QZ.ok = QZ.ids.filter(function(id){
    const d = QZ.done[id], q = BYID[id];
    return !!(d && q && d.p === q.a);
  }).length;
}
function remarkAnswer(q, good, idx){
  /* he changed his mind before submitting: the attempt already happened, so its
     count does not move - only what he ended up choosing, and the statistics
     that follow the latest answer */
  STORE.reviseAttempt(S, q, idx, !!good, {now: Date.now()});
}
function answer(idx){
  const q = BYID[QZ.ids[QZ.i]];
  if(!q) return;
  /* an exam is his to change until he submits: picking again moves the answer */
  if(QZ.mode === "exam" && QZ.keyed){
    QZ.picked = idx; QZ.locked = false;
    QZ.done[q.id] = {p:idx};
    recount(); saveQZ(); beep("ok"); renderQuiz();
    return;
  }
  if(QZ.mode === "exam"){
    const first = !QZ.done[q.id];
    const good = idx === q.a;
    QZ.picked = idx; QZ.locked = false;
    QZ.done[q.id] = {p:idx, ok:good};
    if(first) recordAnswer(q, good, idx, true); else remarkAnswer(q, good, idx);
    recount();
    saveQZ(); beep(first ? (good?"ok":"bad") : "ok"); renderQuiz();
    return;
  }
  if(QZ.locked) return;
  QZ.picked = idx; QZ.locked = true;
  const good = idx === q.a;
  QZ.done[q.id] = {p:idx, ok:good};
  recordAnswer(q, good, idx);
  recount();
  saveQZ(); beep(good?"ok":"bad");
  renderQuiz();
}
function bankQTime(){
  if(!QZ || !QZ.qT0) return;
  const id = QZ.ids[QZ.i];
  if(!QZ.qIn) QZ.qIn = {};
  QZ.qIn[id] = (QZ.qIn[id] || 0) + (Date.now() - QZ.qT0);
  QZ.qT0 = 0;
}
function nextQ(){
  if(!QZ) return;
  bankQTime();
  QZ.i++; QZ.locked = false; QZ.picked = null;
  if(QZ.i >= QZ.ids.length){ finishQuiz(); return; }
  saveQZ(); renderQuiz();
}
function submitExam(){
  if(!QZ) return;
  var left = QZ.ids.filter(function(id){ return !QZ.done[id]; }).length;
  var flagged = QZ.ids.filter(function(id){ return QZ.flags && QZ.flags[id]; }).length;
  if(!left && !flagged){ finishQuiz(); return; }
  var msg = left ? ('فاضل ' + left + ' سؤال من غير إجابة. هيتحسبوا غلط في النتيجة.') : 'كل الأسئلة متجاوبة.';
  if(flagged) msg += ' وفيه ' + flagged + ' سؤال معلّم للرجوع له.';
  openModal('<h3 style="font-size:16px">تسليم الامتحان؟</h3><p class="mut" style="font-size:13.5px">' + msg + '</p><div class="row mt"><button class="btn grow" onclick="closeModal()">أكمل</button><button class="btn primary grow" onclick="closeModal();finishQuiz()">سلّم</button></div>');
}
function tickTimer(){
  clearInterval(window._qt);
  if(!QZ || QZ.mode !== "exam") return;
  /* the clock is read from the time the exam started, so closing the app does
     not stop it; the first check runs immediately, so an exam that ran out
     while it was closed submits the moment it reopens */
  const step = function(){
    if(!QZ || QZ.mode !== "exam"){ clearInterval(window._qt); return; }
    const left = QZ.limit - (Date.now() - QZ.t0);
    if(left <= 0){ clearInterval(window._qt); finishQuiz(); return; }
    const el = $("qTimer"); if(!el) return;
    const m = Math.floor(left/60000), s = Math.floor(left%60000/1000);
    el.textContent = m+":"+(s<10?"0":"")+s;
    el.classList.toggle("warn", left < 120000);
  };
  step();
  window._qt = setInterval(step, 500);
}
/* ===================== the review, after the session =====================
   Every question of the set, and under it every option with the reason it is
   right or wrong - the per-distractor reasoning he studies from, not only the
   one-line explanation. The session is kept, so the review can be opened again
   later without redoing the questions. */
function reviewItem(q, pick, n, secs){
  if(!q) return "";
  const right = pick != null && pick === q.a;
  const h = [];
  h.push('<div class="revq">');
  h.push('<div class="rq-top"><span class="rq-n ltr" dir="ltr">'+n+'</span><span class="rq-st '+(pick == null ? "skip" : right ? "ok" : "bad")+'">'+(pick == null ? "من غير إجابة" : right ? "صح" : "غلط")+'</span></div>');
  /* the question and its options are English, the frame around them is Arabic:
     each English block carries its own direction, so a full stop never jumps to
     the front of the line */
  h.push('<div class="rq-q" dir="ltr">'+esc(q.q)+'</div>');
  h.push('<div class="rq-opts">');
  q.o.forEach(function(opt, i){
    const isKey = i === q.a, isMine = pick === i;
    const cls = "rq-opt" + (isKey ? " key" : "") + (isMine && !isKey ? " mine" : "");
    const mark = isKey ? "✓" : (isMine ? "✗" : "");
    h.push('<div class="'+cls+'" dir="ltr"><span class="rq-l">'+["A","B","C","D","E"][i]+'</span><span class="rq-t">'+esc(opt)+'</span>'+(mark?'<span class="rq-m">'+mark+'</span>':'')+'</div>');
    /* the reason, for every option that is not the answer */
    if(!isKey && q.why && q.why[i]) h.push('<div class="rq-why" dir="ltr">'+esc(q.why[i])+'</div>');
  });
  h.push('</div>');
  h.push('<div class="rq-e" dir="ltr">'+bidiRuns(q.e||"")+'</div>');
  /* the page it came from, under the explanation: a wrong answer should be one
     glance from the line in the book that fixes it */
  if(pageLine(q)) h.push('<div class="rq-src" dir="auto">'+esc(pageLine(q))+'</div>');
  h.push(quoteHtml(q));
  if(secs) h.push('<div class="rq-t2 ltr" dir="ltr">'+secs+'s</div>');
  h.push('</div>');
  return h.join("");
}
/* a hundred-question exam would put a thousand elements on the screen at once
   on a cheap tablet, so the review draws a page at a time and the rest waits
   behind one button; the page is remembered so "more" keeps what is already read */
let REV_SHOW = 15;
function reviewInner(ids, picks, qin){
  const list = ids || [];
  const h = ['<div class="revlist">'];
  const upto = Math.min(list.length, REV_SHOW);
  for(let i=0;i<upto;i++){
    const q = BYID[list[i]]; if(!q) continue;
    const pick = picks && picks[list[i]] != null ? picks[list[i]] : null;
    const secs = qin && qin[list[i]] ? Math.round(qin[list[i]]/1000) : 0;
    h.push(reviewItem(q, pick, i+1, secs));
  }
  h.push('</div>');
  if(list.length > upto){
    h.push('<button class="btn wide mt" onclick="moreReview()">اعرض '+Math.min(15, list.length-upto)+' كمان · فاضل '+(list.length-upto)+'</button>');
  }
  return h.join("");
}
function reviewBlock(ids, picks, qin){
  REV_SHOW = 15;
  return '<div id="revwrap">' + reviewInner(ids, picks, qin) + '</div>';
}
function moreReview(){
  const w = document.getElementById("revwrap");
  const r = S.lastReview;
  if(!w || !r) return;
  REV_SHOW += 15;
  w.innerHTML = reviewInner(r.ids, r.picks, r.qin);
}
function saveReview(ids, done, qin, title){
  const picks = {};
  (ids||[]).forEach(function(id){ const d = done && done[id]; picks[id] = d ? d.p : null; });
  S.lastReview = {ids:(ids||[]).slice(), picks:picks, qin:qin || {}, title:title || "", t:Date.now()};
  save();
}
function openLastReview(){
  const r = S.lastReview;
  if(!r || !r.ids || !r.ids.length){ toast("لسه مفيش جلسة تتراجع"); return; }
  if(!window.MID_KEYS_READY && r.ids.some(function(id){ var q = BYID[id]; return q && typeof q.a !== "number"; })){
    loadMidKeys(openLastReview); return;
  }
  go("quiz");
  const h = [];
  h.push('<div class="backrow"><button class="iconbtn" onclick="QZ=null;go(\'quiz\')">→</button><div class="grow"><div style="font-weight:800">مراجعة الجلسة</div><div class="mut2" style="font-size:12.5px">'+esc(r.title||"")+' · '+r.ids.length+' سؤال</div></div></div>');
  h.push(reviewBlock(r.ids, r.picks, r.qin));
  h.push('<div class="row mt"><button class="btn wide ghost" onclick="QZ=null;go(\'home\')">الرئيسية</button></div>');
  $("view-quiz").innerHTML = h.join("");
}
function finishQuiz(){
  /* a keyed model has no answer on the page until he submits: the key is fetched
     and merged here, then this same call runs again to score and to review */
  if(QZ && QZ.keyed && !sittingKeysReady(QZ.key)){ loadSittingKeys(QZ.key, finishQuiz); return; }
  clearInterval(window._qt); clearInterval(window._qe);
  if(QZ && QZ.t0) addStudyTime(Date.now() - QZ.t0);
  /* the score is read from the answer he ends up with on each question, so
     changing an answer before submitting moves the score instead of adding to it */
  const total = QZ.ids.length;
  const ok = QZ.ids.filter(function(id){
    const d = QZ.done[id], q = BYID[id];
    return !!(d && q && d.p === q.a);
  }).length;
  /* an exam earns its xp at submission, from the answers he ended with:
     moving an answer can neither farm xp nor lose it */
  if(QZ.mode === "exam") S.xp = (S.xp||0) + ok*10;
  const pct = Math.round(ok/total*100);
  addXp();
  try{ if(window.GAME) GAME.afterSet(pct); }catch(e){}
  try{ if(window.MOMENT) MOMENT.watch(); }catch(e){}
  var _blankN = QZ.ids.filter(function(id){ return !QZ.done[id]; }).length;
  S.history.unshift({t:Date.now(), title:QZ.title, ok:ok, total:total, mode:QZ.mode,
                     sid:QZ.sid || "", blank:_blankN, pct:pct,
                     ms:(QZ.t0 ? Math.max(0, Date.now() - QZ.t0) : 0)});
  S.history = S.history.slice(0, 30);
  S.lastQuiz = {title:QZ.title, ok:ok, total:total, pct:pct};
  if(pct >= 80) setTimeout(function(){ fx("complete"); }, 260);
  if(QZ.mode === "random" && pct > (S.best||0)) S.best = pct;
  if(QZ.key && (QZ.key.indexOf("mid:") === 0 || QZ.key.indexOf("past:") === 0)){ S.midBest = S.midBest || {}; if(!S.midBest[QZ.key] || pct > S.midBest[QZ.key]) S.midBest[QZ.key] = pct; }
  S.quiz = null;
  if(QZ && QZ.key) dropExam(QZ.key, true);
  /* the set is finished, so its place is cleared: next time he opens it he starts at the top */
  if(QZ && QZ.key){ if(!S.runs) S.runs = {}; delete S.runs[QZ.key]; }
  save();
  const h = [];
  h.push('<div class="hero" style="text-align:center"><div style="width:52px;height:52px;margin:0 auto;color:#34D399">'+ic(pct>=80?"trophy":pct>=50?"flame":"book")+'</div>');
  h.push('<h1 style="font-size:20px;margin-top:6px">'+pct+'%</h1><p class="ltr" dir="ltr">'+ok+' of '+total+' correct</p></div>');
  var _blank = QZ.ids.filter(function(id){ return !QZ.done[id]; }).length;
  h.push('<div class="grid2 mt">');
  h.push('<div class="stat"><div class="n">'+ok+'</div><div class="l">صح</div></div>');
  h.push('<div class="stat"><div class="n">'+(total-ok-_blank)+'</div><div class="l">غلط</div></div>');
  if(_blank) h.push('<div class="stat"><div class="n">'+_blank+'</div><div class="l">من غير إجابة</div></div>');
  h.push('</div>');
  var _tp = {};
  QZ.ids.forEach(function(id){
    var q2 = BYID[id]; if(!q2) return;
    var t2 = (TOPICS[q2.t]||{}).t || q2.t;
    if(!_tp[t2]) _tp[t2] = {n:0, ok:0};
    _tp[t2].n++; var d2 = QZ.done[id]; if(d2 && d2.p === q2.a) _tp[t2].ok++;
  });
  var _tks = Object.keys(_tp);
  if(_tks.length > 1){
    h.push('<div class="card mt"><div style="font-weight:800;margin-bottom:6px">بالموضوع</div>');
    _tks.forEach(function(k){
      var r2 = _tp[k], p2 = Math.round(r2.ok/r2.n*100);
      h.push('<div class="row" style="justify-content:space-between;align-items:center"><span class="mut" style="font-size:12.5px">'+esc(k)+'</span><span class="mut2 ltr" dir="ltr" style="font-size:11.5px">'+r2.ok+'/'+r2.n+' · '+p2+'%</span></div>');
      h.push('<div class="bar"><i style="width:'+p2+'%"></i></div>');
    });
    h.push('</div>');
  }
  /* the review of the whole set, with the reason for every option, in both
     modes: an exam and a practice set are studied the same way afterwards */
  saveReview(QZ.ids, QZ.done, QZ.qIn, QZ.title);
  h.push('<div class="card mt"><div class="row" style="justify-content:space-between;align-items:baseline"><div style="font-weight:800">مراجعة كل الأسئلة</div><span class="mut2" style="font-size:11.5px">وشرح كل اختيار</span></div>');
  h.push(reviewBlock(QZ.ids, (function(){ var p={}; QZ.ids.forEach(function(id){ var d=QZ.done[id]; p[id]= d?d.p:null; }); return p; })(), QZ.qIn));
  h.push('</div>');
  /* the set is over: its own mistakes stay reachable from the screen that ends it */
  window.LASTSET = {ids:QZ.ids.slice(), title:QZ.title, key:QZ.key || null};
  const _scoped = mistakesList().filter(function(r){ return QZ.ids.indexOf(r.q.id) >= 0; }).length;
  /* the set is over: "another session" starts a fresh set from the same source,
     never just back to the list, so a session always leads to questions */
  var _again = "startDaily()";
  var _k = (QZ.key || "");
  if(_k.indexOf("mid:") === 0) _again = "startMid(" + _k.slice(4) + ")";
  else if(QZ.mode === "exam") _again = "startExam()";
  else if(_k === "lec:h1" || _k === "lec:h2") _again = "startLecture(" + _k.slice(5) + ")";
  else if(_k === "sweep:h1" || _k === "sweep:h2") _again = "startSweepLec(" + _k.slice(7) + ")";
  else if(_k.indexOf("subj:") === 0) _again = "quizSubject('" + _k.slice(5) + "')";
  else if(_k.indexOf("sweep:") === 0) _again = "startSweep('" + _k.slice(6) + "')";
  else if(_k.indexOf("topic:") === 0) _again = "quizTopic('" + _k.slice(6) + "',true)";
  h.push('<div class="row wrap mt">'
    + (_scoped
        ? '<button class="btn primary grow" onclick="openMistakes({ids:LASTSET.ids.reduce(function(a,id){a[id]=1;return a;},{}), title:LASTSET.title})">أخطاء '+(QZ.key && QZ.key.indexOf("mid:")===0 ? "النموذج" : "الجلسة")+' ('+aD(_scoped)+')</button>'
        : '<button class="btn grow" onclick="openMistakes(null)">كل الأخطاء</button>')
    + '<button class="btn grow" onclick="'+_again+'">جلسة تانية</button></div>');
  h.push('<div class="row mt"><button class="btn wide ghost" onclick="openMistakes(null)">كل الأخطاء ('+aD(mistakesList().length)+')</button></div>');
  h.push('<div class="row mt"><button class="btn wide ghost" onclick="QZ=null;go(\'home\')">الرئيسية</button></div>');
  $("view-quiz").innerHTML = h.join("");
  QZ = null;
  /* the set is over, so the bar that was hidden during it comes back */
  try{ if(window.syncBar) window.syncBar(); }catch(e){}
}

/* ===================== mid exams ===================== */
/* Five fixed sittings of forty questions, drawn only from the mid-term scope and
   written from his own books and slides. Each one runs on the same exam engine as
   the random mock: answer, move between questions, submit, score, and a review of
   every question with its explanation and the page it came from. The questions are
   bank-shaped, so the answers land in the same progress and mistakes records. */
function midIds(m){ return (m.ids && m.ids.length) ? m.ids : ((m.items||[]).map(function(q){ return q.id; })); }
/* The section used to open with a model of ours and his five sat behind it as 2 to 6.
   He asked for that first model to go, so his five are now 1 to 5: every saved thing
   that pointed at a model number moves down one, and everything belonging to the old
   model 1 goes with it - its score, its place in his history, its answers and its
   mistakes. The questions' own ids keep their mx2- to mx6- prefix, because the saved
   answers, mistakes and attempt log point at those ids and nothing shows them. */

/* The answer key used to sit on the same letter far too often. Every mid item's options
   were re-ordered with the key travelling with them, seeded by the item id, so the file
   and the page agree. A pick he already made was stored as an index into the OLD order,
   so this walks every saved pick once and moves it to the new order. It touches nothing
   else: scores, mistakes and attempt counts are untouched. */
function midRotateMigrate(){
  if(typeof S === "undefined" || !S) return;
  if(!S.meta) S.meta = {};
  if(S.meta.midRotate === 1) return;
  var M = (typeof window !== "undefined" && window.MID_ROTMAP) || null;
  if(!M){ return; }
  var moved = 0;
  function mv(id, p){
    if(p === null || p === undefined) return p;
    var m = M[id];
    if(!m || typeof p !== "number" || p < 0 || p >= m.length) return p;
    moved++; return m[p];
  }
  if(S.attempts && S.attempts.length){
    S.attempts.forEach(function(a){ if(a && M[a.q]) a.p = mv(a.q, a.p); });
  }
  if(S.exams){
    Object.keys(S.exams).forEach(function(k){
      var e = S.exams[k]; if(!e || !e.done) return;
      Object.keys(e.done).forEach(function(id){
        var d = e.done[id]; if(d && typeof d === "object" && M[id]) d.p = mv(id, d.p);
      });
    });
  }
  if(S.lastReview && S.lastReview.picks){
    Object.keys(S.lastReview.picks).forEach(function(id){ if(M[id]) S.lastReview.picks[id] = mv(id, S.lastReview.picks[id]); });
  }
  S.meta.midRotate = 1;
  save();
  try{ console.log("mid rotate migration: " + moved + " picks moved"); }catch(e){}
}

function midRenumber(){
  if(typeof S === "undefined" || !S) return;
  if(!S.meta) S.meta = {};
  if(S.meta.midRenumber === 1) return;
  var AR = "٠١٢٣٤٥٦٧٨٩";
  var toNum = function(str){
    var out = 0, seen = false;
    for(var i = 0; i < (str||"").length; i++){ var d = AR.indexOf(str[i]); if(d < 0) return null; out = out*10 + d; seen = true; }
    return seen ? out : null;
  };
  var shift = function(map){
    var out = {};
    Object.keys(map || {}).forEach(function(k){
      var m = k.match(/^mid:(\d+)$/);
      if(!m){ out[k] = map[k]; return; }
      var n = +m[1];
      if(n >= 2) out["mid:" + (n-1)] = map[k];
    });
    return out;
  };
  S.midBest = shift(S.midBest);
  S.runs = shift(S.runs);
  if(S.quiz && S.quiz.key){
    var qm = String(S.quiz.key).match(/^mid:(\d+)$/);
    if(qm){
      var qn = +qm[1];
      if(qn >= 2) S.quiz.key = "mid:" + (qn-1);
      else S.quiz = null;                 /* a sitting of the removed model */
    }
  }
  S.history = (S.history || []).filter(function(h){
    var m = /^امتحان الميد (.+)$/.exec((h && h.title) || "");
    if(!m) return true;
    var n = toNum(m[1]);
    if(n === null) return true;
    if(n <= 1) return false;              /* the removed model's score goes with it */
    h.title = "امتحان الميد " + aD(n-1);
    return true;
  });
  if(S.lastReview){
    if((S.lastReview.ids || []).some(function(id){ return /^mx1-/.test(id); })) S.lastReview = null;
    else {
      var lm = /^امتحان الميد (.+)$/.exec(S.lastReview.title || "");
      var ln = lm ? toNum(lm[1]) : null;
      if(ln && ln > 1) S.lastReview.title = "امتحان الميد " + aD(ln-1);
    }
  }
  ["seenQ","wrong","fav","fixed","cards","notesRead"].forEach(function(k){
    var m = S[k];
    if(!m || typeof m !== "object") return;
    Object.keys(m).forEach(function(id){ if(/^mx1-/.test(id)) delete m[id]; });
  });
  if(Array.isArray(S.attempts)) S.attempts = S.attempts.filter(function(a){ return !(a && /^mx1-/.test(a.q)); });
  if(S.parked) Object.keys(S.parked).forEach(function(id){ if(/^mx1-/.test(id)) delete S.parked[id]; });
  S.meta.midRenumber = 1;
  save();
}
function pastKeyed(){ return (typeof MID_PAST !== "undefined") && !!MID_PAST.scored; }
function sittingKeyed(key){
  var k = String(key || "");
  if(k.indexOf("past:") === 0) return pastKeyed();
  return midKeyed(k);
}
function sittingKeysReady(key){
  return (String(key||"").indexOf("past:") === 0) ? !!window.PAST_KEYS_READY : !!window.MID_KEYS_READY;
}
function loadSittingKeys(key, cb){
  if(String(key||"").indexOf("past:") === 0) return loadPastKeys(cb);
  return loadMidKeys(cb);
}
/* the past-year key arrives as one letter per question. It is read the same way the
   models' key is: fetched at submit, decoded, and written onto the items - by our
   question id when the file uses one, or by "subject-number" when it uses that. */
function loadPastKeys(cb){
  if(window.PAST_KEYS_READY){ cb(); return; }
  if(window._pastKeyLoad){ window._pastKeyLoad.push(cb); return; }
  window._pastKeyLoad = [cb];
  var sc = document.createElement("script");
  sc.src = "past-key.js?v=" + (window.__BUILD || "");
  sc.onload = function(){
    try{
      var raw = window.PAST_KEY_B64 || "";
      var bin = atob(raw), bytes = new Uint8Array(bin.length);
      for(var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var key = JSON.parse(new TextDecoder("utf-8").decode(bytes));
      var letters = "ABCDE";
      var put = function(id, val){
        var q = BYID[id]; if(!q) return false;
        var idx = (typeof val === "number") ? val : letters.indexOf(String(val).trim().toUpperCase());
        if(!(idx >= 0 && idx < (q.o||[]).length)) return false;
        q.a = idx;
        return true;
      };
      var n = 0;
      Object.keys(key || {}).forEach(function(k){
        var v = key[k];
        if(v && typeof v === "object") v = v.a !== undefined ? v.a : (v.answer !== undefined ? v.answer : v.letter);
        if(put(k, v)) n++;
      });
      (typeof MID_PAST !== "undefined" ? MID_PAST.groups : []).forEach(function(g){
        g.qs.forEach(function(q){
          if(typeof q.a === "number") return;
          var byNum = key[g.t + "-" + q.n] || key[g.s + "-" + q.n] || key[g.t + ":" + q.n];
          if(byNum !== undefined) put(q.id, byNum);
        });
      });
      window.PAST_KEYS_READY = true;
      if(QZ && QZ.keyed && String(QZ.key||"").indexOf("past:") === 0){
        QZ.ids.forEach(function(id){
          var d = QZ.done[id], q = BYID[id];
          if(!d || !q || typeof q.a !== "number") return;
          recordAnswer(q, d.p === q.a, d.p, true);
        });
      }
    }catch(e){ toast("الإجابات مش راضية تفتح، جرّب تسلّم تاني"); }
    var waiting = window._pastKeyLoad || []; window._pastKeyLoad = null;
    waiting.forEach(function(f){ try{ f(); }catch(e){} });
  };
  sc.onerror = function(){
    window._pastKeyLoad = null;
    toast("مفيش مفتاح إجابات لسه للأسئلة دي");
  };
  document.head.appendChild(sc);
}
function midKeyed(key){
  /* only the models he wrote himself hide their key; model 1 keeps its answers
     inline and shows the explanation the moment he answers, as it always has */
  var hit = String(key || "").match(/^mid:(\d+)$/);
  if(!hit) return false;
  var m = (typeof MID_EXAMS !== "undefined") ? MID_EXAMS.filter(function(x){ return x.n === +hit[1]; })[0] : null;
  return !!(m && m.keyed);
}
/* the five models he wrote himself carry no answer in the page. The key is one
   encoded file that is requested for the first time here, when he submits, and
   decoded into the same bank items the engine already scores and reviews. */
function loadMidKeys(cb){
  if(window.MID_KEYS_READY){ cb(); return; }
  if(window._midKeyLoad){ window._midKeyLoad.push(cb); return; }
  window._midKeyLoad = [cb];
  var sc = document.createElement("script");
  sc.src = "mid-key.js?v=" + (window.__BUILD || "");
  sc.onload = function(){
    try{
      var bin = atob(window.MID_KEY_B64 || "");
      var bytes = new Uint8Array(bin.length);
      for(var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var key = JSON.parse(new TextDecoder("utf-8").decode(bytes));
      Object.keys(key).forEach(function(id){
        var q = BYID[id]; if(!q) return;
        q.a = key[id].a; q.e = key[id].e;
      });
      window.MID_KEYS_READY = true;
      /* the attempts are written now, with the key in hand, so his progress, his
         mistakes and the subject counts move exactly as in any other exam */
      if(QZ && QZ.keyed){
        QZ.ids.forEach(function(id){
          var d = QZ.done[id], q = BYID[id];
          if(!d || !q || typeof q.a !== "number") return;
          recordAnswer(q, d.p === q.a, d.p, true);
        });
      }
    }catch(e){ toast("الإجابات مش راضية تفتح، جرّب تسلّم تاني"); }
    var waiting = window._midKeyLoad || []; window._midKeyLoad = null;
    waiting.forEach(function(f){ try{ f(); }catch(e){} });
  };
  sc.onerror = function(){
    window._midKeyLoad = null;
    toast("مش قادر أجيب الإجابات، اتأكد من النت وجرّب تاني");
  };
  document.head.appendChild(sc);
}
function midBestOf(n){ return ((S.midBest||{})["mid:"+n]) || null; }
function bestOfKey(key){ return ((S.midBest||{})[key]) || null; }
function midRow(m){
  const best = midBestOf(m.n);
  const n = midIds(m).length;
  const open = examState("mid:" + m.n);
  const sub = !m.ready ? 'لسه بيتكتب'
    : (open
        ? ('لسه مفتوح · سؤال ' + aD(Math.min((open.i||0)+1, open.ids.length)) + ' من ' + aD(open.ids.length)
           + ' · ' + aD(Object.keys(open.done||{}).length) + ' محلول')
        : (aD(n) + ' سؤال · ' + aD(m.minutes) + ' دقيقة' + (best !== null ? ' · أحسن نتيجة ' + aP(best) : '')));
  const p = !m.ready ? '—' : (open ? mmss(open.left) : aD(n));
  return '<button class="drow' + (m.ready ? '' : ' drow-empty') + '"' + (m.ready ? ' onclick="startMid(' + m.n + ')"' : ' disabled') + '>'
    + '<span class="line"><span class="n">نموذج ' + aD(m.n) + (open ? ' <span class="tag amb">ناقص</span>' : '') + '</span>'
    + '<span class="p"><bdi dir="ltr">' + p + '</bdi></span></span>'
    + '<span class="sub">' + sub + '</span></button>';
}
/* ---- أسئلة السنين السابقة: his صقور collection, read only, no answers ---- */
let PAST_OPEN = null;
/* the reading view answers in place: tapping an option scores it, tells him at once,
   and writes the attempt exactly where every other question writes it, so it lands in
   his progress, his subject counts and his mistakes */
let PAST_ANS = {};
function pastAnswer(gi, qi, idx){
  var g = (typeof MID_PAST !== "undefined") ? MID_PAST.groups[gi] : null;
  if(!g) return;
  var q = g.qs[qi]; if(!q) return;
  if(q.excluded){ toast("السؤال ده مشغول بالقلم في الورقة، مش داخل في التصحيح"); return; }
  if(typeof q.a !== "number"){ toast("الإجابة لسه ما وصلتش"); return; }
  if(PAST_ANS[q.id] !== undefined) return;
  var good = idx === q.a;
  PAST_ANS[q.id] = idx;
  STORE.recordAttempt(S, q, idx, good, {sid:"", mode:"practice", day:todayKey(), sec:q.t, page:pageLine(q)});
  save();
  beep(good ? "ok" : "bad");
  renderMid();
}
function pastCount(){
  var n = 0;
  (typeof MID_PAST !== "undefined" ? MID_PAST.groups : []).forEach(function(g){ n += (g.qs||[]).length; });
  return n;
}
function renderPastGroup(){
  var g = (typeof MID_PAST !== "undefined") ? MID_PAST.groups[PAST_OPEN] : null;
  if(!g) return "";
  var h = [];
  h.push('<div class="backrow"><button class="iconbtn" onclick="PAST_OPEN=null;renderMid()">→</button><div class="grow"><div style="font-weight:800">' + esc(g.t) + '</div><div class="mut2" style="font-size:12.5px">' + aD(g.qs.length) + ' سؤال · زي ما هي من الملف</div></div></div>');
  h.push('<div class="card tight"><div class="mut" style="font-size:12.5px;line-height:1.7">الأسئلة دي من ملف صقور ال Renal (ميد)، منقولة زي ما هي بألفاظها واختياراتها، ومعاها مصدر كل سؤال. '
    + (MID_PAST.scored ? 'دوس على أي اختيار وهتعرف صح ولا غلط على طول، والاختيار بيتحسب في تقدّمك وأخطائك. ولو عايز تمتحن من غير ما تشوف، ابدأ الجلسة.' : 'الإجابات لسه ما وصلتش، فالأسئلة دي للقراءة بس دلوقتي.') + '</div></div>');
  if(MID_PAST.scored && !window.PAST_KEYS_READY){
    loadPastKeys(function(){ try{ renderMid(); }catch(e){} });
  }
  if(MID_PAST.scored){
    var _ps = examState("past:" + g.s);
    var _pn = g.qs.filter(function(q){ return !q.excluded; }).length;
    h.push('<div class="row wrap mb"><button class="btn primary grow" onclick="startPastGroup(' + PAST_OPEN + ')">'
      + (_ps ? 'كمّل (' + aD(Math.min(_ps.i + 1, _pn)) + '/' + aD(_pn) + ')' : 'ابدأ الجلسة (' + aD(_pn) + ')') + '</button>'
      + '<button class="btn grow" onclick="openMistakes(pastScope(' + PAST_OPEN + '))">أخطاء ' + esc(g.t) + '</button></div>');
  }
  g.qs.forEach(function(q, i){
    h.push('<div class="card tight" style="margin-top:10px">');
    h.push('<div class="row" style="justify-content:space-between;align-items:center;gap:8px"><span class="mut2 ltr" dir="ltr" style="font-size:12px">' + aD(i+1) + '</span><span class="tag amb ltr" dir="ltr" style="font-size:11px">' + esc(q.src) + '</span></div>');
    h.push('<div class="qstem" style="font-size:15px;margin-top:8px">' + esc(q.q) + '</div>');
    if(q.excluded) h.push('<div class="mut2" style="font-size:12px;margin-top:4px">مشغول في الورقة بقلم شطب على الاختيارات — مش داخل في التصحيح</div>');
    var picked = PAST_ANS[q.id];
    var done = picked !== undefined;
    (q.o||[]).forEach(function(o, j){
      var cls = "opt";
      if(done){
        if(j === q.a) cls += " correct";
        else if(j === picked) cls += " wrong";
        else cls += " dim";
      }
      var can = (!done && !q.excluded && typeof q.a === "number");
      h.push('<button class="' + cls + '"' + (can ? ' onclick="pastAnswer(' + PAST_OPEN + ',' + (i) + ',' + j + ')"' : ' disabled style="cursor:default"') + '>'
        + '<span class="k">' + ["A","B","C","D","E"][j] + '</span><span>' + esc(o) + '</span></button>');
    });
    if(done){
      var right = picked === q.a;
      h.push('<div class="expl' + (right ? '' : ' bad') + '"><div class="h">'
        + (right ? ic("check","sm") + ' <span class="lbl">صح</span>'
                 : ic("check","sm") + ' <span class="lbl">الإجابة الصح:</span> <bdi class="ans" dir="ltr">' + esc(q.o[q.a]) + '</bdi>')
        + '</div>' + (q.e ? '<div style="margin-top:4px">' + esc(q.e) + '</div>' : '') + '</div>');
    }
    h.push('</div>');
  });
  h.push('<div class="row mt"><button class="btn wide ghost" onclick="PAST_OPEN=null;renderMid();window.scrollTo(0,0)">رجوع للنماذج</button></div>');
  return h.join("");
}
function renderMid(){
  const box = $("view-mid"); if(!box) return;
  if(PAST_OPEN !== null){ box.innerHTML = renderPastGroup(); return; }
  const ready = MID_EXAMS.filter(function(m){ return m.ready; });
  const done = ready.filter(function(m){ return midBestOf(m.n) !== null; }).length;
  const first = ready.length ? ready[0].n : 1;
  const h = [];
  h.push('<div class="dhead"><h1 class="dh-t">امتحانات الميد</h1><p class="dh-s">'+aCount(ready.length,"نموذج","نموذجين","نماذج","نموذج")+' على مقرر الميد، أربعين سؤال لكل نموذج، والتصحيح والمراجعة في الآخر.</p></div>');
  const openM = ready.filter(function(m){ return !!examState("mid:" + m.n); })[0];
  h.push('<div class="dcont"><div class="k">' + (openM ? 'نموذج ' + aD(openM.n) + ' لسه مفتوح' : (done ? 'كمّلت ' + aD(done) + ' من ' + aD(ready.length) : 'ابدأ من هنا')) + '</div>'
    + '<div class="t">' + (openM
        ? ('فاضل ' + mmss(examState("mid:" + openM.n).left) + ' · سؤال ' + aD(Math.min(examState("mid:" + openM.n).i + 1, 40)) + ' من ' + aD(40))
        : (aD(40) + ' سؤال · ' + aD(40) + ' دقيقة · التصحيح والمراجعة في الآخر')) + '</div>'
    + '<button class="go" onclick="startMid(' + (openM ? openM.n : first) + ')"><span class="go-i">' + ic("continue","sm") + '</span>'
    + (openM ? 'كمّل نموذج ' + aD(openM.n) : 'ابدأ نموذج ' + aD(first)) + '</button></div>');
  h.push('<div class="sec"><div class="sec-h"><h2>النماذج</h2><span class="meta">' + aD(40) + ' سؤال لكل نموذج</span></div>');
  MID_EXAMS.forEach(function(m){ h.push(midRow(m)); });
  /* the same five sittings as a file he can keep: served from the site itself, with
     the name it should land under in his downloads folder */
  h.push('<a class="drow" href="files/Renal_Mid_Term_7_Models.pdf" download="Renal_Mid_Term_7_Models.pdf" rel="noopener">'
    + '<span class="line"><span class="n">ملف الأسئلة</span><span class="p">' + ic("download","sm") + '</span></span>'
    + '<span class="sub">النماذج السبعة كـ PDF، نفس الأسئلة اللي هنا — نزّله على جهازك</span></a>');
  const _mm = mistakesList().filter(function(r){ return /^mx[1-7]-/.test(r.q.id); }).length;
  h.push('<button class="drow" onclick="openMistakes(midScope())">'
    + '<span class="line"><span class="n">أخطاء النماذج</span><span class="p"><bdi dir="ltr">' + aD(_mm) + '</bdi></span></span>'
    + '<span class="sub">' + (_mm ? 'اللي غلطت فيه في النماذج السبعة بس' : 'مفيش أخطاء في النماذج لحد دلوقتي') + '</span></button>');
  h.push('</div>');
  /* his past-year collection: readable here, no key, so nothing is scored */
  if(typeof MID_PAST !== "undefined" && MID_PAST.groups && MID_PAST.groups.length){
    h.push('<div class="sec"><div class="sec-h"><h2>أسئلة السنين السابقة</h2><span class="meta">' + aD(pastCount()) + ' سؤال · من غير إجابات</span></div>');
    MID_PAST.groups.forEach(function(g, i){
      var _open = examState("past:" + g.s);
      h.push('<button class="drow" onclick="PAST_OPEN=' + i + ';renderMid();window.scrollTo(0,0)">'
        + '<span class="line"><span class="n">' + esc(g.t) + (_open ? ' <span class="tag amb">ناقص</span>' : '') + '</span><span class="p"><bdi dir="ltr">' + aD(g.qs.length) + '</bdi></span></span>'
        + '<span class="sub">' + aD(g.qs.filter(function(q){ return !q.excluded; }).length) + ' سؤال · ' + (MID_PAST.scored
            ? ('جلسة بتتصحح' + (bestOfKey("past:" + g.s) !== null ? ' · أحسن نتيجة ' + aP(bestOfKey("past:" + g.s)) : ''))
            : 'اقرأهم زي ما هم') + '</span></button>');
    });
    h.push('<a class="drow" href="' + MID_PAST.file + '" download="Saqour-Renal-Mid-Questions.pdf" rel="noopener">'
      + '<span class="line"><span class="n">ملف الأسئلة</span><span class="p">' + ic("download","sm") + '</span></span>'
      + '<span class="sub">صقور ال Renal (ميد) كـ PDF — نفس الأسئلة اللي فوق</span></a>');
    h.push('<div class="card tight"><div class="mut" style="font-size:12.5px;line-height:1.75">الملف مفيهوش إجابات، فالأسئلة دي للقراءة بس لحد ما تتحل من كتبك.</div></div>');
    h.push('</div>');
  }
  h.push('<div class="sec"><div class="sec-h"><h2>اللي داخل في الامتحان</h2><span class="meta">حسب مقرر الميد</span></div>');
  var scope = [
    ['Anatomy', 'شرائح ١-٨', MID_MIX.anat],
    ['Histology', 'ص. ٢١-٢٦', MID_MIX.histo],
    ['Physiology', 'ص. ٣٥-٤٩', MID_MIX.physio],
    ['Microbiology', 'ص. ١٠٨-١١٤', MID_MIX.micro],
    ['Pharmacology', 'ص. ١٢٧-١٤٠', MID_MIX.pharm],
    ['Pathology', 'ص. ٧٦-٧٩', MID_MIX.patho]
  ];
  scope.forEach(function(r){
    h.push('<div class="drow drow-static"><span class="line"><span class="n">' + r[0] + '</span><span class="p"><bdi dir="ltr">' + aD(r[2]) + '</bdi></span></span>'
      + '<span class="sub">' + r[1] + ' من المقرر</span></div>');
  });
  h.push('</div>');
  h.push('<div class="card tight"><div class="mut" style="font-size:12.5px;line-height:1.75">النماذج السبعة: الأناتومي من محاضرتك لحد آخر الحالب، والباثو من ملف الـ glomerular، والباقي زي ما هو. '
    + 'مفيش إجابة ظاهرة قبل التسليم: التصحيح والشرح بيوصلوا أول ما تسلّم النموذج.</div></div>');
  box.innerHTML = h.join("");
}
function startPastGroup(i){
  if(!whenBank(function(){ startPastGroup(i); })) return;
  var g = (typeof MID_PAST !== "undefined") ? MID_PAST.groups[i] : null;
  if(!g) return;
  if(!MID_PAST.scored){ toast("إجابات الأسئلة دي لسه ما وصلتش"); return; }
  var st = examState("past:" + g.s);
  if(st){ askResume("past:" + g.s, "أسئلة " + g.t, st); return; }
  beginPastGroup(i);
}
function beginPastGroup(i){
  var g = (typeof MID_PAST !== "undefined") ? MID_PAST.groups[i] : null;
  if(!g || !MID_PAST.scored) return;
  var ids = g.qs.filter(function(q){ return !q.excluded; }).map(function(q){ return q.id; });
  startQuiz(ids, "أسئلة السنين · " + g.t, "exam", "past:" + g.s, ids.length * 60000);
}
function pastScope(i){
  var g = (typeof MID_PAST !== "undefined") ? MID_PAST.groups[i] : null;
  if(!g) return null;
  var ids = {}; g.qs.forEach(function(q){ ids[q.id] = 1; });
  return {ids:ids, title:"أخطاء " + g.t};
}
function startMid(n){
  if(!whenBank(function(){ startMid(n); })) return;
  var m = (typeof MID_EXAMS !== "undefined") ? MID_EXAMS.filter(function(x){ return x.n === n; })[0] : null;
  if(!m || !m.ready || !midIds(m).length){ toast("النموذج ده لسه بيتكتب"); return; }
  var st = examState("mid:" + n);
  if(st) { askResume("mid:" + n, "نموذج " + aD(n), st); return; }
  beginMid(n);
}
function beginMid(n){
  var m = (typeof MID_EXAMS !== "undefined") ? MID_EXAMS.filter(function(x){ return x.n === n; })[0] : null;
  if(!m) return;
  startQuiz(midIds(m), "امتحان الميد " + aD(m.n), "exam", "mid:" + m.n, m.minutes * 60000);
}
function startFresh(key){
  dropExam(key);
  var hit = String(key||"").match(/^mid:(\d+)$/);
  if(hit){ beginMid(+hit[1]); return; }
  var ps = String(key||"").match(/^past:([a-z]+)$/);
  if(ps && typeof MID_PAST !== "undefined"){
    MID_PAST.groups.forEach(function(g, i){ if(g.s === ps[1]) beginPastGroup(i); });
  }
}

/* ===================== flashcards ===================== */
let FC = null;
function startCards(list, title){
  if(!list.length){ toast("مفيش كاردز"); return; }
  FC = {ids:list.map(function(c){return c.id;}), i:0, flipped:false, title:title||"كاردز", ok:0};
  /* the deck is remembered, so closing the app in the middle of it does not
     lose the place: reopening the cards puts him back on the same card */
  S.cardRun = {ids:FC.ids.slice(), i:0, title:FC.title, ok:0};
  save();
  go("cards");
}
function cardsSubject(sid){ startCards(CARDS.filter(function(c){ return cardSubj(c) === sid; }), "كاردز "+SUB(sid).name); }
function cardsTopic(tid){ startCards(cardsByTopic(tid), TOPICS[tid].t); }
function flipCard(){ FC.flipped = !FC.flipped; renderCards(); }
let _swX = null, _swMoved = false;
function cardTap(){ if(_swMoved){ _swMoved = false; return; } flipCard(); }
function swStart(e){ try{ _swX = e.changedTouches[0].clientX; }catch(err){ _swX = null; } }
function swEnd(e){
  if(_swX === null) return;
  let dx = 0;
  try{ dx = e.changedTouches[0].clientX - _swX; }catch(err){ dx = 0; }
  _swX = null;
  if(Math.abs(dx) < 44 || !FC) return;
  _swMoved = true;
  if(!FC.flipped){ flipCard(); return; }
  if(dx < 0) rate(1); else rate(0);
}


/* ================= features: favourites, search, read-only, resume ================= */
/* a flag is his own mark: "come back to this one", separate from right and
   wrong, and it travels with the session when he closes the app */
function toggleFlag(){
  if(!QZ) return;
  const id = QZ.ids[QZ.i];
  if(!QZ.flags) QZ.flags = {};
  if(QZ.flags[id]) delete QZ.flags[id]; else QZ.flags[id] = 1;
  /* the mark also lives on the question itself, so the bank filter can still
     find it after this session is over */
  if(!S.flagged) S.flagged = {};
  if(QZ.flags[id]) S.flagged[id] = 1; else delete S.flagged[id];
  saveQZ(); save(); renderQuiz();
  toast(QZ.flags[id] ? "اتعلّم للرجوع له" : "اتشال العلام");
}
/* on a desktop keyboard: arrows move, the letter or the number picks, F flags */
document.addEventListener("keydown", function(e){
  try{
    if(!QZ || typeof CURRENT === "undefined" || CURRENT !== "quiz") return;
    const tag = (e.target && e.target.tagName || "").toLowerCase();
    if(tag === "input" || tag === "textarea") return;
    const q = BYID[QZ.ids[QZ.i]]; if(!q) return;
    const k = e.key;
    if(k === "ArrowRight" || k === "PageDown"){ e.preventDefault(); nextQ(); return; }
    if(k === "ArrowLeft" || k === "PageUp"){ e.preventDefault(); if(QZ.i > 0){ prevQ(); } return; }
    if(k === "f" || k === "F"){ e.preventDefault(); toggleFlag(); return; }
    if(k === "m" || k === "M"){ e.preventDefault(); openMap(); return; }
    if(QZ.locked && QZ.mode !== "exam") return;
    const letter = "abcde".indexOf(String(k).toLowerCase());
    const digit = parseInt(k, 10);
    const idx = letter >= 0 ? letter : (!isNaN(digit) && digit >= 1 && digit <= q.o.length ? digit - 1 : -1);
    if(idx >= 0 && idx < q.o.length){ e.preventDefault(); answer(idx); }
  }catch(err){}
});
function toggleFav(qid){
  if(!S.fav) S.fav = {};
  if(S.fav[qid]) delete S.fav[qid]; else S.fav[qid] = 1;
  save(); toast(S.fav[qid] ? "اتضاف للمفضلة" : "اتشال من المفضلة");
  renderQuiz();
}
function startRandom(){
  if(!whenBank(function(){ startRandom(); })) return;
  const pool = ALLQ.slice();
  for(let i=pool.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=pool[i]; pool[i]=pool[j]; pool[j]=t; }
  startQuiz(pool.slice(0,20).map(function(q){ return q.id; }), "اختبار عشوائي", "random");
}
function startFav(){
  if(!whenBank(function(){ startFav(); })) return;
  const ids = Object.keys(S.fav||{}).filter(function(id){ return BYID[id]; });
  if(!ids.length){ toast("مفيش أسئلة محفوظة لسه"); return; }
  if(!window.MID_KEYS_READY && ids.some(function(id){ return typeof BYID[id].a !== "number"; })){
    loadMidKeys(startFav); return;
  }
  startQuiz(ids, "المفضلة", "practice");
}
function searchBank(v){
  if(!whenBank(function(){ searchBank(v); })) return;
  const out = $("searchOut"); if(!out) return;
  const q = (v||"").trim();
  if(q.length < 2){ out.innerHTML = '<div class="mut2" style="font-size:12px">اكتب حرفين على الأقل.</div>'; return; }
  const hits = ALLQ.filter(function(x){
    return (x.q||"").indexOf(q) >= 0 || (x.o||[]).some(function(o){ return (o||"").indexOf(q) >= 0; }) || (x.e||"").indexOf(q) >= 0;
  }).slice(0, 25);
  if(!hits.length){ out.innerHTML = '<div class="mut2" style="font-size:12.5px">مفيش نتيجة لـ «'+esc(q)+'».</div>'; return; }
  out.innerHTML = '<div class="mut2" style="font-size:12px;margin-bottom:6px">'+hits.length+' نتيجة</div>' + hits.map(function(x){
    return '<div class="topicitem" onclick="quizTopic(\''+x.t+'\')"><div class="num">'+SUB(x.s).name.slice(0,1)+'</div><div class="grow"><div class="t">'+esc(x.q.slice(0,80))+'</div><div class="m">'+SUB(x.s).name+'</div></div><div class="mut2">›</div></div>';
  }).join("");
}
function readOnly(tid){
  if(!whenBank(function(){ readOnly(tid); })) return;
  const t = TOPICS[tid]; const qs = qsByTopic(tid);
  const h = [];
  h.push('<div class="spread mb"><div><div style="font-weight:700;font-size:15px">'+esc(t.t)+'</div><div class="mut2" style="font-size:12px">'+qs.length+' سؤال · الإجابة الصح متعلّمة والشرح تحتها</div></div><button class="iconbtn" onclick="closeModal()">'+ic('close','sm')+'</button></div>');
  qs.forEach(function(q,i){
    h.push('<div class="card tight" style="margin-bottom:10px"><div class="qstem" style="font-size:14.5px;margin:0 0 8px">'+(i+1)+'. '+esc(q.q)+'</div>');
    q.o.forEach(function(o,idx){
      const good = idx === q.a;
      h.push('<div style="padding:6px 0;border-bottom:1px solid var(--line);font-size:13.6px;'+(good?'font-weight:700;color:var(--teal)':'')+'">'+["A","B","C","D"][idx]+'. '+esc(o)+(good?' ✓':'')+'</div>');
    });
    if(q.e) h.push('<div class="mut" style="font-size:12.8px;margin-top:8px">'+esc(q.e)+'</div>');
    h.push('</div>');
  });
  openModal(h.join(""));
}
function resumeQuestion(){
  if(!whenBank(function(){ resumeQuestion(); })) return;
  if(resumeQZ()) return;
  const q = BYID[S.lastQ]; if(!q){ toast("مفيش سؤال محفوظ"); return; }
  quizTopic(q.t);
}


/* ================= written questions (self-graded) ================= */
function openWritten(){
  if(!whenBank(function(){ openWritten(); })) return;
  if(!S.written) S.written = {};
  const h = [];
  h.push('<div class="spread mb"><div><div style="font-weight:700;font-size:15px">أسئلة مكتوبة</div><div class="mut2 ltr" dir="ltr" style="font-size:12px">'+WRITTEN.length+' سؤال · تصحيح ذاتي</div></div><button class="iconbtn" onclick="closeModal()">'+ic('close','sm')+'</button></div>');
  SUBJECTS.forEach(function(sub){
    const items = WRITTEN.map(function(w,i){ return {w:w,i:i}; }).filter(function(x){ return x.w.s === sub.id; });
    if(!items.length) return;
    h.push('<div class="mut2" style="font-size:11.5px;margin:12px 0 6px;letter-spacing:.4px">'+sub.en.toUpperCase()+'</div>');
    items.forEach(function(x){
      const g = S.written[x.i];
      const tag = g === 2 ? ' <span class="tag em">عرفتها</span>' : g === 1 ? ' <span class="tag amb">جزئي</span>' : g === 0 ? ' <span class="tag rose">غلط</span>' : '';
      h.push('<div class="topicitem" onclick="openWrittenItem('+x.i+')"><div class="num">'+(x.i+1)+'</div><div class="grow"><div class="t">'+esc(x.w.q)+'</div><div class="m">اذكر / عدّد</div></div>'+tag+'</div>');
    });
  });
  openModal(h.join(""));
}
function openWrittenItem(i){
  const w = WRITTEN[i]; if(!w) return;
  const h = [];
  h.push('<div class="spread mb"><div class="mut2" style="font-size:12px">المطلوب <bdi dir="rtl">'+(i+1)+'</bdi> من '+WRITTEN.length+'</div><button class="iconbtn" onclick="openWritten()">'+ic('arrow','sm')+'</button></div>');
  h.push('<div class="qstem" style="margin-top:0">'+esc(w.q)+'</div>');
  h.push('<div class="field"><label>Your answer</label><textarea id="wAns" dir="ltr" rows="4" style="width:100%;padding:12px;border:1px solid var(--line2);border-radius:2px;background:var(--paper2);font-family:inherit;font-size:14.5px" placeholder="Write what you remember, then check."></textarea></div>');
  h.push('<button class="btn primary wide" id="wShow" onclick="revealWritten('+i+')">اعرض الإجابة النموذجية</button>');
  h.push('<div id="wModel" hidden class="mt"><div class="card tight" style="background:#EAF3F0;border-color:#B9D3CB"><div style="font-weight:700;font-size:12.5px;margin-bottom:4px">Model answer</div><div style="font-size:14px" dir="ltr">'+esc(w.a)+'</div>'
    +(w.src?'<div class="expl-page" style="margin-top:8px">'+esc(w.src)+'</div>':'')
    +quoteHtml(w.quote?{quote:w.quote}:w)+'</div>');
  h.push('<div class="row mt" style="gap:6px"><button class="btn sm grow" onclick="gradeWritten('+i+',2)">عرفتها</button><button class="btn sm grow" onclick="gradeWritten('+i+',1)">جزئي</button><button class="btn sm grow" onclick="gradeWritten('+i+',0)">غلط</button></div></div>');
  openModal(h.join(""));
}
function revealWritten(i){
  const el = $("wModel"); if(el) el.hidden = false;
  const b = $("wShow"); if(b) b.style.display = "none";
}
function gradeWritten(i, g){
  if(!S.written) S.written = {};
  S.written[i] = g;
  if(g === 2) addXp(3);
  save(); beep(g === 2 ? "ok" : g === 0 ? "bad" : "ok");
  toast(g === 2 ? "متعلّم: عرفتها" : g === 1 ? "متعلّم: جزئي" : "متعلّم: غلط");
  openWritten();
}


/* ---------- session controls: exit, back a step, question map ---------- */
function exitQuiz(){
  clearInterval(window._qt); clearInterval(window._qe);
  saveExam();
  const back = QZ ? QZ.backTo : null;
  QZ = null;
  if(back && typeof openSubject === "function"){ openSubject(back); }
  else { go("quiz"); renderQuiz(); }
}
function prevQ(){
  if(!QZ || QZ.i <= 0) return;
  QZ.i--; QZ.locked = false; QZ.picked = null;
  saveQZ(); renderQuiz();
}
function jumpQ(i){
  if(!QZ) return;
  QZ.i = i; QZ.locked = false; QZ.picked = null;
  closeModal();
  if(QZ.list){
    const id = QZ.ids[i];
    const el = id ? document.getElementById("qc-" + id) : null;
    saveQZ();
    if(el){ try{ el.scrollIntoView({block:"start"}); }catch(e){} return; }
  }
  renderQuiz();
}
function openMap(){
  if(!QZ) return;
  const h = [];
  const doneN = Object.keys(QZ.done).length;
  h.push('<div class="maphead"><b>خريطة الأسئلة</b><span class="mut2 ltr" dir="ltr">'+doneN+' / '+QZ.ids.length+'</span></div>');
  h.push('<div class="qmap">');
  var flagged = 0;
  QZ.ids.forEach(function(id, i){
    const d = QZ.done[id];
    let cls = 'qn';
    if(d) cls += QZ.keyed ? ' skip' : (d.ok ? ' ok' : ' bad');
    else if(QZ.seen[id]) cls += ' skip';
    if(QZ.flags && QZ.flags[id]){ cls += ' flg'; flagged++; }
    if(i === QZ.i) cls += ' cur';
    h.push('<button class="'+cls+'" onclick="jumpQ('+i+')">'+(i+1)+'</button>');
  });
  h.push('</div>');
  if(QZ.keyed) h.push('<div class="mapkey"><span class="k skip"></span>متجاوب <span class="k flg"></span>معلّم <span class="k"></span>لسه</div>');
  else h.push('<div class="mapkey"><span class="k ok"></span>صح <span class="k bad"></span>غلط <span class="k skip"></span>اتشاف <span class="k flg"></span>معلّم <span class="k"></span>لسه</div>');
  if(flagged){
    const open = QZ.ids.filter(function(id){ return QZ.flags[id] && !QZ.done[id]; }).length;
    h.push('<div class="mut2" style="font-size:11.5px;margin-top:8px">'+flagged+' سؤال معلّم'+(open? ' · '+open+' منهم لسه من غير إجابة':'')+'</div>');
  }
  h.push('<div class="row mt"><button class="btn sm grow" onclick="closeModal()">قفل</button><button class="btn primary grow" onclick="exitQuiz()">خروج من الجلسة</button></div>');
  openModal(h.join(""));
}

/* ===================== أسئلة سنين سابقة =====================
   The 142 renal items from the nine Qena papers live in data/past.js.
   Only items whose answer the past-year file settles are scored here; the rest
   sit in a closed list under the run cards so he can still read them.
   ============================================================ */

const PAST_ORDER = ['physio', 'patho', 'anat', 'histo', 'micro', 'pharm'];

/* register the scored items with the quiz engine, without putting them in the
   normal bank (they are their own section and must not turn up in a random run).
   They arrive with the bank, so this runs from installBank(). */
function registerPastItems(){
  PAST_SCORED.forEach(function(q){
    q.s = q.subj;
    q.t = 'past-' + q.subj;
    q.past = true;
    q.why = q.why ? [q.why] : null;
    if(BYID && !BYID[q.id]) BYID[q.id] = q;
    if(typeof TOPICS !== 'undefined' && !TOPICS[q.t]){
      TOPICS[q.t] = {id:q.t, s:q.subj, t:'أسئلة سنين سابقة · ' + SUB(q.subj).name};
    }
  });
  PAST_PARKED.forEach(function(q){ q.t = 'past-' + q.subj; });
}

function pastScoredOf(subj){ return PAST_SCORED.filter(function(q){ return q.subj === subj; }); }
function pastParkedOf(subj){ return PAST_PARKED.filter(function(q){ return q.subj === subj; }); }

function startPast(subj, fresh){
  if(!whenBank(function(){ startPast(subj, fresh); })) return;
  const key = "past:" + subj;
  if(!fresh && resumeRun(key)) return;
  const list = pastScoredOf(subj);
  if(!list.length){ toast('مفيش أسئلة محسومة في المادة دي'); return; }
  startRun(list.map(function(q){ return q.id; }), 'سنين سابقة · ' + SUB(subj).name, 'practice', key);
}

let PASTOPEN = {};
function openParked(subj){
  PASTOPEN[subj] = true;
  renderPast();
  const el = $('view-past');
  if(el){ const items = el.querySelectorAll('.card.tight'); const last = items[items.length - 1]; if(last) last.scrollIntoView({block:'center'}); }
}
function togglePast(subj){
  PASTOPEN[subj] = !PASTOPEN[subj];
  renderPast();
}

function renderPast(){
  const box = $('view-past');
  if(!box) return;
  const h = [];
  const scoredN = PAST_SCORED.length;
  const parkedN = PAST_PARKED.length;

  h.push('<div class="sechead"><h3>أسئلة سنين سابقة</h3><span class="mut2" style="font-size:12px">' + (scoredN + parkedN) + ' سؤال</span></div>');

  h.push('<div class="card"><div style="font-weight:800;font-size:15px">أسئلة الرينال من أوراق قنا</div>' +
    '<div class="mut" style="font-size:12.5px;margin-top:4px">١٤٢ سؤال من تسع أوراق، ٢٠٢١ لحد ٢٠٢٦. كل سؤال بنصه واختياراته زي ما مطبوع في الورقة، وجنبه الورقة والسنة ورقم السؤال.</div>' +
    '<div class="mut2" style="font-size:12px;margin-top:6px">' + scoredN + ' سؤال إجابته محسومة من كتبك وبيتقيّم، و' + parkedN + ' سؤال في القسم المقفول تحت.</div></div>');

  h.push('<div class="sechead"><h3>ابدأ بمادة</h3></div>');
  h.push('<div class="pickgrid">');
  PAST_ORDER.forEach(function(sid){
    const s = SUB(sid);
    const sc = pastScoredOf(sid).length;
    const pk = pastParkedOf(sid).length;
    h.push('<div class="pickcell' + (sc ? '' : ' empty') + '"' + (sc ? ' onclick="startPast(\'' + sid + '\')"' : ' onclick="openParked(\'' + sid + '\')"') + '>');
    h.push('<div class="pc-name">' + esc(s.name) + '</div>');
    h.push('<div class="pc-sub ltr" dir="ltr">' + (sc ? sc + ' سؤال بيتقيّم' : 'مفيش اختيار من متعدد محسوم') + '</div>');
    h.push('<div class="pc-foot"><span class="pc-n ltr" dir="ltr">' + (pk ? pk + ' مقفول' : '') + '</span></div>');
    h.push('</div>');
  });
  h.push('</div>');

  h.push('<div class="sechead"><h3>القسم المقفول</h3><span class="mut2" style="font-size:12px">' + parkedN + ' سؤال</span></div>');
  h.push('<div class="card tight"><div class="mut" style="font-size:12.5px">الأسئلة اللي كتبك مش بتحسمها، واللي مطبوعة غلط في الورقة، والأسئلة المقالية والعملي اللي ملهاش اختيارات. مش بتتحسب في أي درجة، ومكتوب جنب كل واحد السبب.</div></div>');

  PAST_ORDER.forEach(function(sid){
    const list = pastParkedOf(sid);
    if(!list.length) return;
    const s = SUB(sid);
    h.push('<div class="topicitem" onclick="togglePast(\'' + sid + '\')"><div class="num">' + esc(s.name.slice(0, 1)) + '</div>' +
      '<div class="grow"><div class="t">' + esc(s.name) + '</div><div class="m">' + list.length + ' سؤال مقفول</div></div>' +
      '<div class="mut2">' + (PASTOPEN[sid] ? '−' : '+') + '</div></div>');
    if(PASTOPEN[sid]){
      list.forEach(function(q){
        const why = q.reason === 'unsettled' ? 'كتبك مش بتحسمه' : (q.reason === 'flawed' ? 'مطبوع غلط' : 'مكتوب/عملي من غير اختيارات');
        h.push('<div class="card tight" style="margin:8px 0">');
        h.push('<div class="spread" style="gap:8px"><span class="tag amb ltr" dir="ltr">' + esc(q.tag) + '</span><span class="tag rose">' + why + '</span></div>');
        h.push('<div dir="auto" style="font-weight:700;font-size:14px;margin-top:8px">' + esc(q.q || '—') + '</div>');
        if(q.o && q.o.length){
          h.push('<div class="mut" style="font-size:13px;margin-top:6px" dir="ltr">' + q.o.map(function(o, i){ return ['A', 'B', 'C', 'D'][i] + '. ' + esc(o); }).join('<br>') + '</div>');
        }
        if(q.ans) h.push('<div style="font-size:13px;margin-top:8px"><b>الورقة/الكتاب:</b> <span dir="auto" style="display:inline-block">' + esc(q.ans) + '</span></div>');
        if(q.why) h.push('<div class="mut" dir="auto" style="font-size:12.5px;margin-top:6px">' + esc(q.why) + '</div>');
        if(q.gap) h.push('<div class="mut2" style="font-size:12px;margin-top:6px">ناقص: <span dir="auto" style="display:inline-block">' + esc(q.gap) + '</span></div>');
        if(q.src) h.push('<div class="expl-page" dir="auto" style="font-size:11.5px;margin-top:6px">' + esc(q.src) + '</div>');
        h.push('</div>');
      });
    }
  });

  box.innerHTML = h.join('');
}

/* ===================== library + reader ===================== */
let SHELF_LIST = false;
function toggleShelf(){ SHELF_LIST = !SHELF_LIST; renderReader(); }
let ROPEN = null, RPDF = null, RPAGE = 1, RPAGES = 0, RZOOM = 1, RBUSY = false;

function shelfPos(){ try{ return JSON.parse(localStorage.getItem("mp.readPos")||"{}"); }catch(e){ return {}; } }
function renderReader(){
  if(ROPEN) return renderBookView();
  const h = [];
  h.push('<div class="sechead"><h3>المكتبة</h3><span class="mut2 ltr" dir="ltr" style="font-size:12px">'+BOOKS.length+' كتب</span></div>');
  h.push('<p class="mut" dir="ltr" style="font-size:13px;text-align:right">المراجع اللي ورا كل مادة، تتقرأ هنا من غير ما تسيب المنصة. الصفحات بتحمّل مع كل تقليبة.</p>');
  const _subs = [];
  BOOKS.forEach(function(b){ if(_subs.indexOf(b.s) < 0) _subs.push(b.s); });
  h.push('<div class="rfind"><input id="rq" class="rqin" type="search" placeholder="دوّر على كتاب أو مادة" oninput="rFilter()" dir="auto">');
  h.push('<div class="rchips"><button class="rchip on" data-s="all" onclick="rFilt(this.dataset.s)">الكل</button>');
  _subs.forEach(function(sid){ h.push('<button class="rchip" data-s="'+sid+'" onclick="rFilt(this.dataset.s)">'+esc(SUB(sid).en)+'</button>'); });
  h.push('</div></div>');
  h.push('<div class="shelfbar"><span class="mut2 ltr" dir="ltr" id="rfound" style="font-size:11.5px">'+BOOKS.length+' كتب</span><button class="btn sm" onclick="toggleShelf()">'+(SHELF_LIST?'كانفاس':'قائمة')+'</button></div>');
  h.push('<div class="shelf'+(SHELF_LIST?' list':'')+'">');
  BOOKS.forEach(function(b){
    const last = shelfPos()[b.id] || (S.readPos||{})[b.id];
    const size = b.kb >= 1024 ? (b.kb/1024).toFixed(1)+" MB" : b.kb+" KB";
    const meta = (b.mark ? b.mark + " · " : "") + SUB(b.s).en + " · " + size + (last ? " · page " + last : "");
    h.push('<button class="shelfcard" data-k="'+esc((b.t+' '+SUB(b.s).en).toLowerCase())+'" data-s="'+b.s+'" style="--c:'+(SUB(b.s).color||'var(--teal)')+'" onclick="openBook(\''+b.id+'\')"><div class="sc-s">'+SUB(b.s).en+'</div><div class="sc-t">'+esc(b.t.replace(/^[^·]*·\s*/,''))+'</div><div class="sc-n">'+size+(last?' · p.'+last:'')+'</div></button>');
  });
  h.push('</div>');
  h.push('<div class="disc mt">دي ملفات الكورس الأصلية زي ما هي. القارئ بيعرضها بس.</div>');
  $("view-reader").innerHTML = h.join("");
  window.scrollTo(0,0);
}

let RFILT = "all";
/* the shelf narrows as he types or picks a subject; nothing re-renders, so the field keeps focus */
function rFilter(){
  const q = (($("rq")||{}).value || "").trim().toLowerCase();
  let n = 0;
  document.querySelectorAll("#view-reader .shelfcard").forEach(function(c){
    const okQ = !q || (c.dataset.k || "").indexOf(q) >= 0;
    const okS = (RFILT === "all") || (c.dataset.s === RFILT);
    const show = okQ && okS;
    c.style.display = show ? "" : "none";
    if(show) n++;
  });
  const f = $("rfound"); if(f) f.textContent = n + " كتب";
}
function rFilt(sid){
  RFILT = sid || "all";
  document.querySelectorAll("#view-reader .rchip").forEach(function(b){ b.classList.toggle("on", (b.dataset.s||"all") === RFILT); });
  rFilter();
}

function openBook(id){
  const b = BOOKS.filter(function(x){ return x.id === id; })[0];
  if(!b) return;
  if(location.protocol !== "file:"){ location.href = "reader.html?book=" + encodeURIComponent(id) + "&v=" + (window.__BUILD || ""); return; }
  ROPEN = id; RPDF = null; RPAGES = 0; RZOOM = 1;
  RPAGE = ((S.readPos||{})[id]) || 1;
  if(CURRENT !== "reader"){ go("reader"); } else { renderReader(); }
}

function closeBook(){
  ROPEN = null; RPDF = null; RPAGE = 1;
  if(CURRENT !== "reader"){ go("reader"); } else { renderReader(); }
}


/* ---------- bookmarks, notes and progress inside a document ---------- */
function docMarks(id){
  if(!S.docMarks) S.docMarks = {};
  if(!S.docMarks[id]) S.docMarks[id] = {bm:[], notes:[]};
  const m = S.docMarks[id];
  if(!m.bm) m.bm = [];
  if(!m.notes) m.notes = [];
  return m;
}
function rBookmark(){
  if(!ROPEN) return;
  const m = docMarks(ROPEN);
  const i = m.bm.indexOf(RPAGE);
  if(i >= 0){ m.bm.splice(i,1); toast("اتشالت من العلامات"); }
  else { m.bm.push(RPAGE); m.bm.sort(function(a,b){ return a-b; }); toast("اتحفظت: صفحة "+RPAGE); }
  save(); renderBookView();
}
function rNote(){
  if(!ROPEN) return;
  const m = docMarks(ROPEN);
  const cur = (m.notes.filter(function(n){ return n.p === RPAGE; })[0] || {}).t || "";
  openModal('<h3 style="font-size:16px">ملاحظة على صفحة '+RPAGE+'</h3><textarea id="rnIn" rows="4" style="width:100%;margin-top:8px" dir="auto">'+esc(cur)+'</textarea><div class="row mt"><button class="btn grow" onclick="closeModal()">إلغاء</button><button class="btn primary grow" onclick="rSaveNote()">احفظ</button></div>');
}
function rSaveNote(){
  const el = $("rnIn"); if(!el || !ROPEN) return;
  const t = (el.value||"").trim();
  const m = docMarks(ROPEN);
  m.notes = m.notes.filter(function(n){ return n.p !== RPAGE; });
  if(t) m.notes.push({p:RPAGE, t:t, at:Date.now()});
  save(); closeModal(); renderBookView();
  toast(t ? "الملاحظة اتحفظت" : "الملاحظة اتشالت");
}
function rGoto(p){ const n = parseInt(p,10); if(!n || n<1) return; RPAGE = Math.min(RPAGES||n, n); savePos(); renderBookView(); }
function savePos(){ if(!ROPEN) return; S.readPos = S.readPos || {}; S.readPos[ROPEN] = RPAGE; save(); }

function renderBookView(){
  const b = BOOKS.filter(function(x){ return x.id === ROPEN; })[0];
  if(!b){ ROPEN = null; return renderReader(); }
  const h = [];
  h.push('<div class="backrow"><button class="iconbtn" onclick="closeBook()">→</button><div class="grow"><div style="font-weight:800;font-size:14.5px">'+esc(b.t)+'</div><div class="mut2 ltr" dir="ltr" style="font-size:11.5px" id="rnum">'+SUB(b.s).en+' · '+esc(b.d)+'</div></div></div>');
  if(b.kind === "html"){
    h.push('<div class="rframe"><iframe src="'+b.f+'" title="'+esc(b.t)+'" loading="lazy"></iframe></div>');
    h.push('<div class="row mt"><a class="btn wide" href="'+b.f+'" target="_blank" rel="noopener">افتح في تاب جديد</a></div>');
  } else {
    h.push('<div class="rbar" dir="ltr"><button class="btn sm" onclick="rStep(-1)">‹ السابق</button><div class="grow center"><input id="rjump" class="rjump" dir="ltr" inputmode="numeric" value="'+RPAGE+'" onchange="rJumpTo(this.value)"><span class="mut2" id="rtot" dir="ltr"> / …</span></div><button class="btn sm" onclick="rStep(1)">التالي ›</button></div>');
    h.push('<div id="rpage" class="rpage"><div class="rmut" dir="ltr">بيفتح الكتاب…</div></div>');
    h.push('<div class="row mt" style="gap:8px"><button class="btn sm grow" onclick="rZoom(-1)">تصغير</button><button class="btn sm grow" onclick="rZoom(1)">تكبير</button><a class="btn sm grow" href="'+b.f+'" target="_blank" rel="noopener">تاب جديد</a></div>');
    /* where he is in the document, and what he marked in it */
    const _m = docMarks(ROPEN);
    const _pct = RPAGES ? Math.round(RPAGE / RPAGES * 100) : 0;
    h.push('<div class="card tight mt"><div class="spread mb"><div style="font-weight:700;font-size:12.5px">تقدّم القراءة</div><span class="mut2 ltr" dir="ltr" style="font-size:11.5px">'+RPAGE+' / '+(RPAGES||"?")+' · '+_pct+'%</span></div><div class="bar"><i style="width:'+_pct+'%"></i></div>');
    h.push('<div class="row mt" style="gap:6px"><button class="btn sm grow" onclick="rBookmark()">'+(_m.bm.indexOf(RPAGE)>=0?'★ شيل العلامة':'☆ علّم الصفحة')+'</button><button class="btn sm grow" onclick="rNote()">✎ ملاحظة</button></div>');
    if(_m.bm.length){
      h.push('<div class="mut2" style="font-size:11.5px;margin-top:10px">صفحات معلّمة</div><div class="row wrap" style="gap:6px">'
        + _m.bm.map(function(p){ return '<button class="tag" style="cursor:pointer" onclick="rGoto('+p+')">'+p+'</button>'; }).join("") + '</div>');
    }
    if(_m.notes.length){
      h.push('<div class="mut2" style="font-size:11.5px;margin-top:10px">ملاحظاتك</div>');
      _m.notes.slice().sort(function(a,b){ return a.p-b.p; }).forEach(function(n){
        h.push('<div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px;padding:5px 0;border-top:1px solid var(--line)"><span class="mut" style="font-size:12.5px;line-height:1.6">'+esc(n.t)+'</span><button class="tag" style="cursor:pointer" onclick="rGoto('+n.p+')">ص '+n.p+'</button></div>');
      });
    }
    h.push('</div>');
  }
  $("view-reader").innerHTML = h.join("");
  window.scrollTo(0,0);
  if(b.kind === "pdf") loadPdf(b);
}

function loadPdf(b){
  if(window.pdfjsLib){ return openPdf(b); }
  if(window._pdfq){ window._pdfq.push(function(){ openPdf(b); }); return; }
  window._pdfq = [function(){ openPdf(b); }];
  const s = document.createElement("script");
  s.src = "books/pdfjs/pdf.min.js";
  s.async = true;
  s.onload = function(){
    try{ pdfjsLib.GlobalWorkerOptions.workerSrc = "books/pdfjs/pdf.worker.min.js"; }catch(e){}
    const q = window._pdfq || []; window._pdfq = null;
    q.forEach(function(f){ try{ f(); }catch(e){} });
  };
  s.onerror = function(){
    const el = $("rpage");
    if(el) el.innerHTML = '<div class="rmut">محرّك الكتاب مش قادر يفتح. <a href="'+b.f+'" target="_blank" rel="noopener">افتح الملف مباشرة</a>.</div>';
  };
  document.head.appendChild(s);
}

async function openPdf(b){
  const el = $("rpage");
  try{
    if(!RPDF){
      RPDF = await pdfjsLib.getDocument(b.f).promise;
      RPAGES = RPDF.numPages;
      if(RPAGE > RPAGES) RPAGE = 1;
      const tot = $("rtot"); if(tot) tot.textContent = " / " + RPAGES;
      const num = $("rnum"); if(num) num.textContent = SUB(b.s).en + " · " + RPAGES + " pages";
    }
    await drawPage();
  }catch(e){
    if(el) el.innerHTML = '<div class="rmut">الكتاب مش راضي يفتح. <a href="'+b.f+'" target="_blank" rel="noopener">افتح الملف مباشرة</a>.</div>';
  }
}

async function drawPage(){
  if(!RPDF || RBUSY) return;
  RBUSY = true;
  const cont = $("rpage");
  try{
    const page = await RPDF.getPage(RPAGE);
    const host = cont ? cont.clientWidth || (window.innerWidth - 28) : (window.innerWidth - 28);
    const w = Math.min(host, 820);
    const base = page.getViewport({scale: 1});
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vp = page.getViewport({scale: (w / base.width) * dpr * RZOOM});
    const c = document.createElement("canvas");
    c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
    c.style.width = "100%"; c.style.height = "auto"; c.style.display = "block"; c.style.background = "#fff";
    if(cont){ cont.innerHTML = ""; cont.appendChild(c); }
    await page.render({canvasContext: c.getContext("2d"), viewport: vp}).promise;
    const jump = $("rjump"); if(jump) jump.value = RPAGE;
    S.readPos = S.readPos || {}; S.readPos[ROPEN] = RPAGE; save();
  }catch(e){
    if(cont) cont.innerHTML = '<div class="rmut">صفحة ' + RPAGE + ' مطلعش.</div>';
  }
  RBUSY = false;
}

function rStep(d){
  if(!RPDF) return;
  const n = RPAGE + d;
  if(n < 1 || n > RPAGES) return;
  RPAGE = n; drawPage(); window.scrollTo({top:0, behavior:"instant"});
}
function rJumpTo(v){
  const n = parseInt(v, 10);
  if(!n || n < 1 || n > RPAGES){ toast("صفحة 1 إلى " + RPAGES); return; }
  RPAGE = n; drawPage(); window.scrollTo({top:0, behavior:"instant"});
}
function rZoom(d){
  RZOOM = Math.max(0.8, Math.min(2.4, RZOOM + d * 0.2));
  drawPage();
}

/* ===================== dashboard + modules ===================== */
function weekTotal(){
  let n = 0; const now = new Date();
  for(let i = 0; i < 7; i++){
    const d = new Date(now.getTime() - i*86400000);
    const k = d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
    n += (S.days && S.days[k]) || 0;
  }
  return n;
}
/* a topic id is not a name: a question topic can be one that only exists as a
   section's question list, so the label comes from the topic, then from the
   section that holds it, then from the subject */
function topicLabel(tid, fallback){
  const t = TOPICS[tid];
  if(t && t.t && t.t !== tid) return t.t;
  let found = "";
  Object.keys(typeof SEC !== "undefined" && SEC ? SEC : {}).forEach(function(sid){
    (SEC[sid] || []).forEach(function(g){
      const list = (g.q || []).concat(g.ids || []);
      if(list.indexOf(tid) >= 0 && !found) found = String(g.n || "").split("·").pop().trim();
    });
  });
  if(found) return found;
  const q = (typeof BYID !== "undefined" && BYID) ? null : null;
  return fallback && fallback !== tid ? fallback : tid;
}

/* the weakest topic, from answers he actually gave: latest-answer accuracy over
   topics with at least three seen questions, worst first */
function weakestTopic(){
  const rows = AN.topics(S, ALLQ, TOPICS).filter(function(t){ return t.uniq >= 3; });
  if(!rows.length) return null;
  rows.sort(function(a,b){ return (a.latestAcc - b.latestAcc) || (b.uniq - a.uniq); });
  const w = rows[0];
  if(!w || w.latestAcc >= 70) return null;
  return {id:w.id, name:topicLabel(w.id, w.name), acc:w.latestAcc, seen:w.uniq};
}
function drillWeak(tid){
  if(!whenBank(function(){ drillWeak(tid); })) return;
  const ids = qsByTopic(tid).filter(function(q){ return !q.sweep; }).map(function(q){ return q.id; });
  if(!ids.length){ toast("مفيش أسئلة في الموضوع ده"); return; }
  startRun(interleaveIds(ids).slice(0, 20), "تدريب · " + ((TOPICS[tid]||{}).t || tid), "practice", "weak:" + tid);
}
function renderDash(){
  const an = AN.overall(S, ALLQ);
  const cov = an.coverage, attAcc = an.attemptAcc, latAcc = an.latestAcc;
  const wt = weakestTopic();
  const lt = S.lastTopic ? TOPICS[S.lastTopic] : null;
  const h = [];
  h.push('<div class="dhead"><h1 class="dh-t">لوحة التقدّم</h1><p class="dh-s">كل اللي عملته لحد دلوقتي، في شاشة واحدة.</p></div>');

  /* one bold block: where he stopped */
  if(lt || S.lastQ){
    h.push('<div class="dcont"><div class="k">كمّل من حيث وقفت</div>');
    h.push(lt
      ? '<div class="t ltr" dir="ltr" style="text-align:start">'+esc(lt.t)+'</div>'
      : '<div class="t" style="text-align:start">آخر سؤال</div>');
    h.push('<div class="pbar" style="--f:'+Math.round(cov)+'%" role="img" aria-label="'+aP(cov)+' من البنك"></div>');
    h.push('<button class="go" onclick="'+(lt ? "openTopic('"+lt.id+"')" : "resumeQuestion()")+'"><span class="go-i">'+ic("continue","sm")+'</span>'+(lt ? 'افتح الملف' : 'آخر سؤال')+'</button></div>');
  } else {
    h.push('<div class="sec"><div class="empty"><div class="t">لسه ما فتحتش حاجة</div><div class="s">ابدأ بأي مادة، والشاشة دي هتتعبّى لوحدها.</div><button onclick="go(\'subjects\')">اختار مادة</button></div></div>');
  }

  /* the numbers: one ruled strip, no ring, no six equal tiles */
  h.push('<div class="dnum">');
  h.push('<div class="dn dn-lead"><span class="dn-i">'+ic("chart","sm")+'</span><b class="ltr" dir="ltr">'+pairL(aZ(an.uniq),aD(an.total))+'</b>'
    + '<span class="l">غطيت <bdi dir="ltr">'+aP(cov)+'</bdi></span></div>');
  h.push('<div class="dn"><span class="dn-i">'+ic("target","sm")+'</span><b><bdi dir="ltr">'+aP(attAcc)+'</bdi></b><span>دقة المحاولات</span></div>');
  h.push('<div class="dn"><span class="dn-i">'+ic("check","sm")+'</span><b><bdi dir="ltr">'+aP(latAcc)+'</bdi></b><span>آخر إجابة</span></div>');
  h.push('<div class="dn"><span class="dn-i">'+ic("cards","sm")+'</span><b>'+aZ(weekTotal())+'</b><span>سؤال الأسبوع</span></div>');
  h.push('</div>');

  /* the one place it says where he is weak */
  if(wt){
    h.push('<div class="dweak"><div class="sec-h"><h2>أضعف موضوع</h2><span class="meta">من إجاباتك</span></div>');
    h.push('<button class="row" onclick="drillWeak(\''+wt.id+'\')"><span class="line"><span class="n">'+esc(wt.name)+'</span><span class="p"><bdi dir="ltr">'+aP(wt.acc)+'</bdi></span></span>');
    h.push('<span class="pbar" style="--f:'+Math.round(wt.acc)+'%"></span>');
    h.push('<span class="sub">'+aCount(wt.seen,"سؤال واحد","سؤالين","أسئلة","سؤال")+' · آخر إجابة</span></button></div>');
  }

  /* by subject: ruled rows, the bar fills from the right */
  h.push('<div class="sec"><div class="sec-h"><h2>حسب المادة</h2><span class="meta">'+aD(SUBJECTS.length)+' مواد</span></div>');
  SUBJECTS.forEach(function(s){
    const st = subjStats(s.id);
    const right = st.total ? aP(st.pct) : '—';
    const sub = st.total ? (aZ(st.seen)+' من '+aD(st.total)+' سؤال محلول') : 'كتابه في المكتبة';
    h.push('<button class="row drow" onclick="openSubject(\''+s.id+'\')">'
      + '<span class="line"><span class="n">'+esc(s.en)+'</span><span class="p"><bdi dir="ltr">'+right+'</bdi></span></span>'
      + (st.total ? '<span class="pbar" style="--f:'+Math.round(st.pct)+'%"></span>' : '')
      + '<span class="sub">'+sub+'</span></button>');
  });
  h.push('</div>');

  h.push('<div class="sig"><span class="sig-m">'+icArch()+'</span><span>Mind Palace</span></div>');
  $("view-dash").innerHTML = h.join("");
  window.scrollTo(0,0);
}

function renderModules(){
  const h = [];
  h.push('<div class="hero hero-sm"><h1>موديول الرينال</h1><p class="mut" style="font-size:13px;margin-top:6px">موديول واحد، تلات ورقات. افتح اللي موجود، والباقي بيقول مستني إيه.</p></div>');
  h.push('<div class="card"><div class="row"><div class="grow"><div class="eyebrow">نهائي</div><div style="font-weight:800;font-size:16px;margin-top:4px">ورقة الفاينل</div><div class="mut" style="font-size:12.5px">لسه ما اتضافتش: ورقة الفاينل بتاعة الكلية ما اتبعتتش. بنك الأسئلة هو البديل لحد ما تيجي.</div></div><button class="btn sm" onclick="go(\'quiz\')">بنك الأسئلة</button></div></div>');
  h.push('<div class="card"><div class="row"><div class="grow"><div class="eyebrow">ميد</div><div style="font-weight:800;font-size:16px;margin-top:4px">ورقة الميد</div><div class="mut" style="font-size:12.5px">لسه ما اتضافتش، لنفس السبب. الامتحان التجريبي اللي تحت أقرب بديل أمين.</div></div><button class="btn sm" onclick="startExam()">امتحان تجريبي</button></div></div>');
  h.push('<div class="sechead"><h3>في هذا الموديول</h3></div>');
  SUBJECTS.forEach(function(s){
    const qn = (BANK[s.id]||[]).filter(function(q){ return !q.sweep; }).length;
    /* a subject that is only a book has no notes: say so instead of failing */
    const mn = (NOTES[s.id] || []).length;
    h.push('<div class="topicitem" onclick="openSubject(\''+s.id+'\')"><div class="num">'+ic(s.icon,'sm')+'</div><div class="grow"><div class="t">'+s.en+'</div><div class="m">'+(mn? mn+' ملفات':'كتابه في المكتبة')+(qn? ' · '+qn+' سؤال':'')+'</div></div><div class="mut2">›</div></div>');
  });
  $("view-modules").innerHTML = h.join("");
  window.scrollTo(0,0);
}

/* ===================== interaction layer: sound, haptics, motion ===================== */
const FX = (function(){
  let ctx = null;
  function on(){ return !(S && S.muted); }
  function ac(){
    if(!on()) return null;
    if(!ctx){ try{ ctx = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){ ctx = null; } }
    if(ctx && ctx.state === "suspended"){ try{ ctx.resume(); }catch(e){} }
    return ctx;
  }
  function tone(freq, dur, type, gain, delay, slideTo){
    const c = ac(); if(!c) return;
    const t0 = c.currentTime + (delay || 0);
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t0);
    if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function haptic(ms){ try{ if(navigator.vibrate && on()) navigator.vibrate(ms); }catch(e){} }
  const voices = {
    tick(){ tone(1180, 0.045, "sine", 0.05); haptic(6); },
    click(){ tone(520, 0.07, "triangle", 0.07, 0, 320); haptic(10); },
    ok(){ tone(660, 0.09, "sine", 0.08); tone(990, 0.14, "sine", 0.07, 0.075); haptic(14); },
    bad(){ tone(320, 0.16, "sine", 0.08, 0, 190); haptic(22); },
    unlock(){ tone(523, 0.12, "triangle", 0.07); tone(784, 0.12, "triangle", 0.07, 0.1); tone(1046, 0.24, "triangle", 0.08, 0.2); haptic([12,40,18]); },
    complete(){ tone(392, 0.18, "sine", 0.06); tone(587, 0.26, "sine", 0.06, 0.14); haptic(16); },
    page(){ tone(880, 0.04, "sine", 0.04); haptic(5); },
    xp(){ tone(880, 0.06, "sine", 0.05); tone(1320, 0.09, "sine", 0.045, 0.05); },
    level(){ tone(196, 0.5, "sine", 0.10); tone(392, 0.42, "triangle", 0.07, 0.02);
      tone(523, 0.20, "triangle", 0.07, 0.14); tone(659, 0.20, "triangle", 0.07, 0.24);
      tone(784, 0.22, "triangle", 0.08, 0.34); tone(1046, 0.40, "sine", 0.09, 0.44);
      tone(1568, 0.30, "sine", 0.04, 0.50); haptic([0,30,50,80]); },
    badge(){ tone(880, 0.10, "triangle", 0.07); tone(1320, 0.16, "triangle", 0.07, 0.08);
      tone(1760, 0.24, "sine", 0.05, 0.16); haptic([12,30,16]); },
    quest(){ tone(587, 0.12, "triangle", 0.07); tone(880, 0.12, "triangle", 0.07, 0.10);
      tone(1174, 0.26, "sine", 0.06, 0.20); haptic([12,26,14]); },
    excellent(){ tone(523, 0.10, "triangle", 0.07); tone(659, 0.10, "triangle", 0.07, 0.09); tone(784, 0.10, "triangle", 0.07, 0.18); tone(1046, 0.22, "triangle", 0.08, 0.27); haptic([10,30,14]); }
  };
  function play(name){ try{ const v = voices[name]; if(v && on()) v(); }catch(e){} }
  return {play: play, haptic: haptic, on: on};
})();
function fx(name){ if(typeof FX !== "undefined") FX.play(name); }

document.addEventListener("pointerdown", function(e){
  const t = e.target && e.target.closest ? e.target.closest(".btn,.qact,.topicitem,.navbtn,#tabrow button,.opt,.subj,.iconbtn,.chip") : null;
  if(!t) return;
  if(t.classList.contains("opt")) fx("click"); else fx("tick");
}, {passive:true});

function animateNumbers(root){
  try{
    if(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    (root || document).querySelectorAll(".stat .n").forEach(function(el){
      const raw = el.textContent || "";
      const m = raw.match(/^(\d+)/);
      if(!m) return;
      const target = parseInt(m[1], 10);
      if(!target || target > 100000) return;
      const t0 = performance.now();
      function step(now){
        const k = Math.min(1, (now - t0) / 260);
        const v = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if(el.firstChild && el.firstChild.nodeType === 3) el.firstChild.nodeValue = v;
        else el.textContent = v + raw.slice(m[1].length);
        if(k < 1) requestAnimationFrame(step); else el.textContent = raw;
      }
      requestAnimationFrame(step);
    });
  }catch(e){}
}

/* ---------- theme system: paper (default) / fire / glassdark / coffee ---------- */
const THEMES = ['paper','fire','glassdark','coffee'];
/* every theme has a light and a dark version; the theme's own look is its default
   mode, and whatever he picks is remembered per theme so switching themes or pages
   never resets it */
const NATIVE_MODE = {paper:'light', fire:'dark', glassdark:'dark', coffee:'dark'};
/* flipped on once every theme's two modes pass the measured contrast sweep */
const MODES_LIVE = true;
function themeMode(t){
  t = t || currentTheme();
  var m = (S && S.modes) ? S.modes[t] : null;
  return (m === 'light' || m === 'dark') ? m : (NATIVE_MODE[t] || 'light');
}
function setMode(mode){
  var t = currentTheme();
  if(!S.modes) S.modes = {};
  S.modes[t] = (mode === 'light') ? 'light' : 'dark';
  save();
  applyTheme(t);
  try{ renderMore(); }catch(e){}
  try{ go(CURRENT, null, false); }catch(e){}
}
function toggleMode(){ setMode(themeMode() === 'dark' ? 'light' : 'dark'); }
const THEME_LABEL = {paper:'ورق الغابة', fire:'نار', glassdark:'زجاج داكن', coffee:'قهوة'};
function currentTheme(){ try{ var v=localStorage.getItem('mp.theme'); return THEMES.indexOf(v) >= 0 ? v : 'paper'; }catch(e){ return 'paper'; } }
function applyTheme(t){
  if(!t){ t = window.__theme || (typeof S !== 'undefined' && S.theme ? S.theme : 'paper'); } else { window.__theme = t; }
  if(t === 'light' || t === 'cream'){ t = 'paper'; }
  if(THEMES.indexOf(t) < 0){ t = 'paper'; }
  if(typeof S !== 'undefined'){ S.theme = t; }
  if(t === 'paper'){ document.documentElement.removeAttribute('data-theme'); }
  else { document.documentElement.setAttribute('data-theme', t); }
  document.documentElement.setAttribute('data-mode', themeMode(t));
  /* a theme switched away from its own look gets the light-skin rules: they are the
     only ones that repaint the fixed surfaces the theme blocks hard-coded */
  document.documentElement.classList.toggle('mode-alt', themeMode(t) !== NATIVE_MODE[t]);
  var mm = document.querySelector('meta[name="theme-color"]');
  if(mm) mm.setAttribute('content', themeMode(t) === 'light'
    ? (t === 'fire' ? '#FBF1EA' : (t === 'glassdark' ? '#EDF2FA' : (t === 'coffee' ? '#FAF2E8' : '#E7EEE1')))
    : (t === 'fire' ? '#140609' : (t === 'glassdark' ? '#070B14' : (t === 'coffee' ? '#150C06' : '#E7EEE1'))));
  const g = document.querySelector('.tglyph');
  if(g) g.textContent = t === 'fire' ? '✷' : (t === 'glassdark' ? '◒' : (t === 'coffee' ? '☕' : '◐'));
  const m = document.querySelector('meta[name="theme-color"]');
  if(m) m.setAttribute('content', t === 'fire' ? '#140609' : (t === 'glassdark' ? '#070B14' : (t === 'coffee' ? '#150C06' : '#E7EEE1')));
  try{
    /* the bar is painted by the sheet now: drop any inline paint left from older builds */
    var nv = document.getElementById('nav');
    if(nv){
      nv.style.removeProperty('background-color');
      nv.style.removeProperty('-webkit-backdrop-filter');
      nv.style.removeProperty('backdrop-filter');
    }
  }catch(e){}
  /* each theme carries its own logo set: the header mark, the favicon sizes and the share image */
  try{
    var ASSET = {
      paper:     {med:'mark_forest.webp',   f32:'sq_forest_32.png',   f64:'sq_forest_64.png',   f192:'icon_forest_192.png',   f512:'icon_forest_512.png'},
      glassdark: {med:'mark_sapphire.webp', f32:'sq_sapphire_32.png', f64:'sq_sapphire_64.png', f192:'icon_sapphire_192.png', f512:'icon_sapphire_512.png'},
      coffee:    {med:'mark_bronze.webp',   f32:'sq_bronze_32.png',   f64:'sq_bronze_64.png',   f192:'icon_bronze_192.png',   f512:'icon_bronze_512.png'},
      fire:      {med:'mark_ember.webp',    f32:'sq_ember_32.png',    f64:'sq_ember_64.png',    f192:'icon_ember_192.png',    f512:'icon_ember_512.png'}
    };
    var a = ASSET[t] || ASSET.paper;
    /* every place the mark is shown follows the theme: the header, the rail's
       brand plate and the More screen. The rail used to keep the forest emblem
       in every theme, which is the bleed he photographed. */
    document.querySelectorAll('img.logomark, .tnav-brand img, .more-logo').forEach(function(im){
      if(im.getAttribute('src') !== a.med) im.setAttribute('src', a.med);
    });
    var l32 = document.querySelector('link[rel="icon"][sizes="32x32"]');
    var l64 = document.querySelector('link[rel="icon"][sizes="64x64"]');
    var l512 = document.querySelector('link[rel="icon"][sizes="512x512"]');
    var at = document.querySelector('link[rel="apple-touch-icon"]');
    if(l32) l32.setAttribute('href', a.f32);
    if(l64) l64.setAttribute('href', a.f64);
    if(l512) l512.setAttribute('href', a.f512);
    if(at) at.setAttribute('href', a.f192);
    var og = document.querySelector('meta[property="og:image"]');
    if(og) og.setAttribute('content', 'https://abdullkamal820-cmd.github.io/renal/' + a.f512);
  }catch(e){}
  try{ localStorage.setItem('mp.theme', t); }catch(e){}
}
function cycleTheme(){
  const order = THEMES; const i = order.indexOf(currentTheme());
  const next = order[(i + 1) % order.length];
  applyTheme(next);
  if(typeof toast === 'function') toast('الثيم: ' + THEME_LABEL[next]);
  if(navigator.vibrate) navigator.vibrate(8);
}
try{ const qp=new URLSearchParams(location.search).get('theme'); if(qp && THEMES.indexOf(qp)>=0){ applyTheme(qp); } else { applyTheme(currentTheme()); } }catch(e){ applyTheme(currentTheme()); }

/* ---------- reading hygiene: keep Latin runs intact, enforce the size floor ---------- */
(function(){
  var AR = /[\u0600-\u06FF]/;
  /* a whole Latin run is one block, not one word at a time: wrapping single words
     let the browser reorder them inside an Arabic line */
  var LAT = /([A-Za-z0-9][A-Za-z0-9%.,:+\/\-]*(?:[ \t]+[A-Za-z0-9][A-Za-z0-9%.,:+\/\-]*)*)/;
  var SKIP = {SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SVG:1,PATH:1,CODE:1,PRE:1,BDI:1};
  var busy = false;
  function wrapText(tn){
    var t = tn.nodeValue;
    if(!t || !AR.test(t) || !LAT.test(t)) return;
    var parts = t.split(LAT);
    if(parts.length < 2) return;
    var frag = document.createDocumentFragment(), changed = false;
    for(var i=0;i<parts.length;i++){
      var p = parts[i]; if(!p) continue;
      if(i % 2 === 1){ var b = document.createElement('bdi'); b.setAttribute('dir','ltr'); b.textContent = p; frag.appendChild(b); changed = true; }
      else frag.appendChild(document.createTextNode(p));
    }
    if(changed) tn.parentNode.replaceChild(frag, tn);
  }
  function sizeFloor(el){
    try{
      var fs = parseFloat(getComputedStyle(el).fontSize);
      if(fs && fs < 13){ el.style.setProperty('font-size','13px','important'); }
    }catch(e){}
  }
  function walk(node){
    if(!node) return;
    if(node.nodeType === 3){ var p = node.parentNode; if(p && !SKIP[p.nodeName]) wrapText(node); return; }
    if(node.nodeType !== 1) return;
    if(SKIP[node.nodeName]) return;
    sizeFloor(node);
    var kids = Array.prototype.slice.call(node.childNodes);
    for(var i=0;i<kids.length;i++) walk(kids[i]);
  }
  function boot(){
    var app = document.querySelector('.app') || document.body;
    walk(app);
    var mo = new MutationObserver(function(muts){
      if(busy) return;
      busy = true;
      for(var i=0;i<muts.length;i++){
        var added = muts[i].addedNodes;
        for(var k=0;k<added.length;k++) walk(added[k]);
      }
      setTimeout(function(){ busy = false; }, 0);
    });
    mo.observe(app, {childList:true, subtree:true});
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* the source's own sentence, shown under the answer wherever an item carries one */
/* a line can carry English and Arabic together: the quote in the book, an
   explanation that names a drug in English inside an Arabic sentence. Each run
   of one script is isolated, so the words keep their order in both directions and
   the quote marks stay with the text they belong to. Where the source glues a
   Latin word straight onto an Arabic one, one space is put back between them -
   the wording is untouched. */
var BIDI_AR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
function bidiRuns(s){
  var t = String(s == null ? "" : s);
  if(!t) return "";
  var isArCh = function(c){ return BIDI_AR.test(c); };
  var isLetCh = function(c){ return isArCh(c) || /[A-Za-z\u00C0-\u024F]/.test(c); };
  /* the punctuation that opens and closes the whole line (the quote marks) stays
     in the line's own direction, so it always sits outside the quoted words */
  var firstL = -1, lastL = -1;
  for(var k = 0; k < t.length; k++){
    if(isLetCh(t.charAt(k))){ if(firstL < 0) firstL = k; lastL = k; }
  }
  if(firstL < 0) return esc(t);
  var head = t.slice(0, firstL), body = t.slice(firstL, lastL + 1), tail = t.slice(lastL + 1);
  /* one run per script: each is isolated, so a word keeps its order whichever way
     the line itself reads, and a Latin word glued to an Arabic one gets its space
     back without a letter of either being touched */
  var runs = [], cur = "", curAr = false, curHas = false;
  for(var j = 0; j < body.length; j++){
    var c = body.charAt(j), a = isArCh(c), l = isLetCh(c);
    if(l && curHas && a !== curAr){ runs.push({ar:curAr, t:cur}); cur = c; curAr = a; curHas = true; continue; }
    cur += c;
    if(l){ curAr = a; curHas = true; }
  }
  runs.push({ar:curAr, t:cur});
  var out = esc(head);
  runs.forEach(function(r, i){
    if(i > 0){
      var prev = runs[i-1].t;
      if(!/\s$/.test(prev) && !/^\s/.test(r.t)) out += " ";
    }
    out += '<bdi dir="' + (r.ar ? "rtl" : "ltr") + '">' + esc(r.t) + '</bdi>';
  });
  return out + esc(tail);
}
function quoteHtml(q){
  if(!q || !q.quote) return "";
  const where = q.slide ? ("slide " + q.slide) : (q.page ? ("p. " + q.page) : "");
  /* the book's own quotation marks are kept when it carries them, so a line like
     "Intermediate host" هو قوقع المياه العذبة quotes the term and not the gloss */
  var _q = /["\u201C\u201D]/.test(q.quote) ? q.quote : ('"' + q.quote + '"');
  return '<div class="srcline" dir="auto">' + bidiRuns(_q)
       + (where ? ' <span class="mut2">· ' + esc(where) + '</span>' : '') + '</div>';
}

/* ===================== the moment layer =====================
   The big beats: a level-up that fills the screen for one beat,
   xp that counts up while he answers, and badges and quests that
   land as a card instead of a toast.

   Two rules, both from him:
   - it has to feel earned: the number rises, the ring goes out,
     the sound is a chord, not a beep;
   - it never blocks: every overlay here is pointer-events:none,
     it closes itself in about a beat, and a tap closes it early
     without swallowing the tap. Fast beats impressive.
   ========================================================== */
const MOMENT = (function(){
  let shownXp = null;          /* what the chip is showing right now */
  let timer = null, el = null;

  function reduce(){
    try{ return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
    catch(e){ return false; }
  }
  function xpv(){ return (typeof S !== "undefined" && S.xp) ? S.xp : 0; }
  function lvn(){ return typeof GAME !== "undefined" ? GAME.level().n : 1; }
  function title(){ try{ return GAME.level().title || ""; }catch(e){ return ""; } }
  function persist(){ try{ if(typeof save === "function") save(); }catch(e){} }

  /* ---------- the chip: counts up, bumps, and lights the bar ---------- */
  function xpTo(v){
    const chip = document.getElementById("xpChip") || document.querySelector(".xpchip");
    const fill = document.getElementById("xpFill");
    const from = (shownXp === null) ? v : shownXp;
    shownXp = v;
    if(chip){
      chip.classList.add("xpchip2");
      const set = function(val){
        const n = lvn();
        const D = (typeof aD === "function") ? aD : function(x){ return String(x); };
        chip.innerHTML = '<span class="x1">المستوى '+D(n)+'</span>'+((val)?'<span class="x2">'+D(val)+' نقطة</span>':'');
      };
      if(reduce() || from === v){ set(v); }
      else {
        const t0 = performance.now(), span = Math.max(1, v - from);
        (function step(now){
          const k = Math.min(1, (now - t0) / 420);
          set(Math.round(from + span * (1 - Math.pow(1 - k, 3))));
          if(k < 1) requestAnimationFrame(step);
          else { set(v); chip.classList.add("bump"); setTimeout(function(){ chip.classList.remove("bump"); }, 380); }
        })(t0);
      }
    }
    if(fill){
      try{
        const L = GAME.level();
        fill.style.width = Math.round(L.into / L.need * 100) + "%";
        const bar = fill.parentNode;
        if(bar){ bar.classList.add("hot"); setTimeout(function(){ bar.classList.remove("hot"); }, 900); }
      }catch(e){}
    }
  }

  /* ---------- level up ---------- */
  function sparks(n){
    const out = [];
    for(let i=0;i<(reduce()?0:n);i++){
      const a = (Math.PI * 2 * i / n) + Math.random() * .4;
      const r = 70 + Math.random() * 90;
      const dx = Math.round(Math.cos(a) * r), dy = Math.round(Math.sin(a) * r - 40);
      out.push('<span class="lvspark" style="--dx:' + dx + 'px;--dy:' + dy + 'px;animation-delay:' + (Math.random()*.28).toFixed(2) + 's"></span>');
    }
    return out.join("");
  }
  function close(){
    if(!el) return;
    const node = el; el = null;
    try{ node.classList.add("out"); }catch(e){}
    setTimeout(function(){ if(node.parentNode) node.parentNode.removeChild(node); }, 340);
  }
  function levelUp(n, ttl){
    close();
    const node = document.createElement("div");
    node.className = "lvwrap";
    node.innerHTML = '<div class="lvbox">'
      + '<span class="lvflame">' + (typeof ic === "function" ? ic("flame") : "🔥") + '</span>'
      + '<div class="lvk">level up</div>'
      + '<div class="lvnwrap"><span class="lvring"></span><span class="lvring two"></span>'
      + sparks(14) + '<div class="lvnum">' + n + '</div></div>'
      + '<div class="lvt">المستوى ' + n + ' · ' + (ttl || title()) + '</div>'
      + '<div class="lvs">كمّل · XP بيتحسب على كل إجابة صح</div>'
      + '</div>';
    document.body.appendChild(node);
    el = node;
    fx("level");
    try{ if(navigator.vibrate && FX && FX.on && FX.on()) navigator.vibrate([0,26,40,60]); }catch(e){}
    clearTimeout(timer);
    timer = setTimeout(close, reduce() ? 700 : 1500);
  }

  /* ---------- badge and quest: a card, not a toast ---------- */
  let ctimers = [];
  function pop(kind, ttl, sub){
    try{
      const node = document.createElement("div");
      node.className = "mcard";
      node.innerHTML = '<span class="mi">' + (kind === "badge" ? "★" : "◆") + '</span>'
        + '<span><span class="mt">' + ttl + '</span><span class="ms">' + (sub || "") + '</span></span>';
      document.body.appendChild(node);
      fx(kind === "badge" ? "badge" : "quest");
      const t1 = setTimeout(function(){ node.classList.add("out"); }, 1350);
      const t2 = setTimeout(function(){ if(node.parentNode) node.parentNode.removeChild(node); }, 1720);
      ctimers.push(t1, t2);
      if(ctimers.length > 12) ctimers = ctimers.slice(-6);
    }catch(e){}
  }

  /* ---------- the streak ---------- */
  function streak(n){
    try{
      const node = document.createElement("div");
      node.className = "excbar big";
      node.innerHTML = '<em>' + n + '</em><b>Excellent</b><span>' + n + ' صح على التوالي</span>';
      document.body.appendChild(node);
      fx("excellent");
      setTimeout(function(){ node.classList.add("out"); }, 1150);
      setTimeout(function(){ if(node.parentNode) node.parentNode.removeChild(node); }, 1700);
    }catch(e){}
  }

  /* ---------- the one call the quiz makes after every answer ---------- */
  function watch(){
    const v = xpv();
    xpTo(v);
    let seen = (typeof S !== "undefined") ? S.lvSeen : null;
    const n = lvn();
    if(seen === null || seen === undefined){
      S.lvSeen = n;                 /* first run: no moment for a level he already had */
      shownXp = v;
      persist();
      return;
    }
    if(n > seen){
      S.lvSeen = n;
      persist();
      levelUp(n);
    }
  }

  /* a tap anywhere closes the overlay early, and the tap still lands */
  document.addEventListener("pointerdown", function(){
    if(el) close();
  }, {passive:true, capture:true});

  return {watch:watch, levelUp:levelUp, pop:pop, streak:streak, xpTo:xpTo};
})();
try{ window.MOMENT = MOMENT; }catch(e){}

/* ===================== modes and filters =====================
   Six ways to choose questions, and the filters that narrow them.
   Everything is drawn from what the app already has: cards, chips,
   tags and the same type. No new look, no new screen furniture.
   ============================================================== */
function msel(){ if(!S.modeSel) S.modeSel = {subject:'all', topic:'all', diff:'all', state:'all', fav:false, wrong:false}; return S.modeSel; }
function mset(k, v){ const m = msel(); m[k] = v; save(); renderModes(); }

function modePool(){
  const m = msel();
  return ALLQ.filter(function(q){
    if(q.sweep) return false;
    if(m.subject !== 'all' && q.s !== m.subject) return false;
    if(m.topic !== 'all' && q.t !== m.topic) return false;
    if(m.diff !== 'all' && q.diff !== m.diff) return false;
    const rec = S.seenQ[q.id];
    if(m.state === 'new' && rec) return false;
    if(m.state === 'seen' && !rec) return false;
    if(m.state === 'right' && !(rec && rec.c)) return false;
    if(m.state === 'wrong' && !(rec && !rec.c)) return false;
    if(m.fav && !(S.fav && S.fav[q.id])) return false;
    if(m.wrong && !(S.wrong && S.wrong[q.id])) return false;
    return true;
  });
}
function topicAccuracy(){
  const out = {};
  ALLQ.forEach(function(q){
    if(q.sweep) return;
    const r = S.seenQ[q.id]; if(!r) return;
    if(!out[q.t]) out[q.t] = {seen:0, ok:0};
    out[q.t].seen++; if(r.c) out[q.t].ok++;
  });
  Object.keys(out).forEach(function(k){ out[k].acc = Math.round(out[k].ok / out[k].seen * 100); });
  return out;
}
function weaknessTopics(){
  const acc = topicAccuracy();
  return Object.keys(acc).filter(function(k){ return acc[k].seen >= 2; })
    .sort(function(a,b){ return acc[a].acc - acc[b].acc; }).slice(0, 3);
}
function startMode(mode){
  if(!whenBank(function(){ startMode(mode); })) return;
  const pool = modePool();
  if(!pool.length){ toast("مفيش أسئلة بالفلتر ده"); return; }
  let ids = [], title = "", m = "practice", limitMs = 0;
  if(mode === "coverage"){
    ids = pickUnseen(pool, 20).map(function(q){ return q.id; });
    title = "تغطية · أسئلة ما اتحلتش الأول";
  } else if(mode === "weakness"){
    const tops = weaknessTopics();
    const sub = tops.length ? pool.filter(function(q){ return tops.indexOf(q.t) >= 0; }) : pool;
    ids = pickUnseen(sub, 20).map(function(q){ return q.id; });
    title = "نقاط الضعف" + (tops.length ? " · " + tops.map(function(t){ return TOPICS[t] ? TOPICS[t].t : t; }).slice(0,2).join(" · ") : "");
  } else if(mode === "revision"){
    const rev = pool.filter(function(q){ return (S.wrong && S.wrong[q.id]) || (S.fav && S.fav[q.id]); });
    const use = rev.length ? rev : pool.filter(function(q){ return S.seenQ[q.id] && !S.seenQ[q.id].c; });
    if(!use.length){ toast("مفيش أخطاء ولا محفوظات في الفلتر ده"); return; }
    ids = use.slice(0, 30).map(function(q){ return q.id; });
    title = "مراجعة · الأخطاء والمحفوظات";
  } else if(mode === "challenge"){
    const hard = pool.filter(function(q){ return q.cog === "discrimination" || q.diff === "hard"; });
    const use = hard.length ? hard : pool;
    ids = pickN(use, 20).map(function(q){ return q.id; });
    title = "تحدّي · تمييز بين حقائق متشابهة";
  } else if(mode === "custom"){
    const n = parseInt(msel().n || 20, 10), mins = parseInt(msel().minutes || 0, 10);
    ids = pickN(pool, n).map(function(q){ return q.id; });
    title = "امتحان مخصص";
    if(mins > 0){ m = "exam"; limitMs = mins * 60000; }
  } else {
    ids = pickN(pool, 20).map(function(q){ return q.id; });
    title = "جلسة مختلطة";
  }
  if(!ids.length){ toast("مفيش أسئلة كافية بالفلتر ده"); return; }
  window.MODE_PANEL = false;
  startQuiz(ids, title, m, null, limitMs);
}
function chipRow(label, key, opts){
  const m = msel();
  return '<div class="mt"><div class="mut2" style="font-size:11.5px;margin-bottom:5px">' + label + '</div><div class="row wrap" style="gap:6px">'
    + opts.map(function(o){
        const on = String(m[key]) === String(o[0]);
        return '<button class="tag' + (on ? ' amb' : '') + '" style="cursor:pointer" onclick="mset(\'' + key + '\',\'' + o[0] + '\')">' + o[1] + '</button>';
      }).join("") + '</div></div>';
}
function renderModes(){
  const box = $("view-quiz"); if(!box) return;
  const m = msel();
  const pool = modePool();
  const h = [];
  h.push('<div class="backrow"><button class="iconbtn" onclick="closeModes()">→</button><div style="font-weight:800">أوضاع وأفلاتر</div></div>');
  h.push('<div class="card"><div class="row" style="justify-content:space-between"><div><div style="font-weight:800">الفلتر</div><div class="mut2" style="font-size:12px">' + pool.length + ' سؤال مطابق</div></div><button class="btn sm" onclick="mset(\'subject\',\'all\');msel().topic=\'all\';msel().diff=\'all\';msel().state=\'all\';msel().fav=false;msel().wrong=false;save();renderModes()">تصفير</button></div>');
  h.push(chipRow("المادة", "subject", [["all","الكل"]].concat(SUBJECTS.filter(function(s){ return (BANK[s.id]||[]).filter(function(q){return !q.sweep;}).length; }).map(function(s){ return [s.id, s.name]; }))));
  h.push(chipRow("الحالة", "state", [["all","الكل"],["new","لسه ما اتحلش"],["seen","اتحل"],["right","صح"],["wrong","غلط"]]));
  h.push(chipRow("الصعوبة", "diff", [["all","الكل"],["easy","سهل"],["medium","متوسط"],["hard","صعب"]]));
  h.push('<div class="row wrap mt" style="gap:6px"><button class="tag' + (m.fav?' amb':'') + '" style="cursor:pointer" onclick="mset(\'fav\',' + (m.fav?'false':'true') + ')">المفضلة</button><button class="tag' + (m.wrong?' amb':'') + '" style="cursor:pointer" onclick="mset(\'wrong\',' + (m.wrong?'false':'true') + ')">الأخطاء</button></div>');
  h.push('</div>');
  const modes = [
    ["coverage","تغطية","الأسئلة اللي ما اتحلتش الأول"],
    ["weakness","نقاط الضعف","المواضيع اللي دقتك فيها أقل"],
    ["revision","مراجعة","الأخطاء والمحفوظات"],
    ["challenge","تحدّي","تمييز بين حقائق متشابهة"],
    ["mixed","مختلط","عشوائي من الفلتر"],
    ["custom","امتحان مخصص","عدد ووقت تختارهم"]
  ];
  h.push('<div class="sechead"><h3>الوضع</h3></div>');
  modes.forEach(function(x){
    h.push('<div class="card tight"><div class="row"><div class="grow"><div style="font-weight:800">' + x[1] + '</div><div class="mut" style="font-size:12.5px">' + x[2] + '</div></div><button class="btn primary sm" onclick="startMode(\'' + x[0] + '\')">ابدأ</button></div></div>');
  });
  h.push('<div class="card tight"><div class="mut2" style="font-size:11.5px;margin-bottom:5px">عدد أسئلة الامتحان المخصص</div><div class="row wrap" style="gap:6px">'
    + [10,20,30,50].map(function(n){ return '<button class="tag' + (parseInt(msel().n||20,10)===n?' amb':'') + '" style="cursor:pointer" onclick="msel().n=' + n + ';save();renderModes()">' + n + '</button>'; }).join("")
    + '</div><div class="mut2" style="font-size:11.5px;margin:9px 0 5px">الوقت بالدقايق (٠ = بدون وقت)</div><div class="row wrap" style="gap:6px">'
    + [0,10,20,30].map(function(n){ return '<button class="tag' + (parseInt(msel().minutes||0,10)===n?' amb':'') + '" style="cursor:pointer" onclick="msel().minutes=' + n + ';save();renderModes()">' + (n?n:'بدون') + '</button>'; }).join("")
    + '</div></div>');
  box.innerHTML = h.join("");
}
function openModes(){ if(!whenBank(openModes)) return; window.MODE_PANEL = true; go("quiz"); }
function closeModes(){ window.MODE_PANEL = false; go("quiz"); }

/* ===================== analytics =====================
   Every number on this screen comes from AN, the one place that
   decides what counts. Five measures, kept apart on purpose:

     coverage   different questions attempted / questions available
     attempts   correct attempts / attempts
     latest     questions whose last answer was right / questions attempted
     mastery    a topic state that needs attempts, coverage and consistency

   Accuracy is never used as if it were progress, and a single right
   answer never makes a topic mastered.
   ====================================================== */
function anSubjects(){
  const list = SUBJECTS.map(function(s){
    return {id:s.id, name:s.name, en:s.en, bank:(BANK[s.id]||[]).filter(function(q){ return !q.sweep; })};
  });
  return AN.subjects(S, list).map(function(x){
    return {id:x.id, name:x.name, total:x.total, uniq:x.uniq, tries:x.attempts,
            cov:x.coverage, acc:x.attemptAcc, latest:x.latestAcc, missed:x.missed, state:x.state};
  });
}
function anTopics(){
  return AN.topics(S, ALLQ, TOPICS).map(function(x){
    return {t:x.id, name:x.name, total:x.total, uniq:x.uniq, tries:x.attempts,
            cov:x.coverage, acc:x.attemptAcc, latest:x.latestAcc, missed:x.missed, state:x.state};
  });
}
function anOverall(){
  const x = AN.overall(S, ALLQ);
  return {total:x.total, uniq:x.uniq, tries:x.attempts, cov:x.coverage,
          acc:x.attemptAcc, latest:x.latestAcc, missed:x.missed, state:x.state};
}
function anWeek(){ return AN.week(S, 7); }
function anCards(){ return {reviewed: STORE.reviewedCards(S), total: CARDS.length, today: cardsToday()}; }

/* the six states a topic can be in, in his words */
const AN_STATE = {
  new:      {t:"لسه ما بدأتش", cls:""},
  starting: {t:"بدأت", cls:""},
  progress: {t:"شغال", cls:""},
  revision: {t:"محتاج مراجعة", cls:"amb"},
  weak:     {t:"ضعيف", cls:"rose"},
  strong:   {t:"قوي", cls:"em"},
  mastered: {t:"متقن", cls:"em"}
};
function anStateTag(st){ const x = AN_STATE[st] || AN_STATE.progress; return '<span class="tag ' + x.cls + '">' + x.t + '</span>'; }

function renderAnalytics(){
  const box = $("view-more"); if(!box) return;
  const o = anOverall(), subs = anSubjects();
  const tops = anTopics().filter(function(t){ return t.uniq >= 2; });
  const weak = tops.slice().sort(function(a,b){ return (a.acc-b.acc) || (b.missed-a.missed); }).slice(0,3);
  const strong = tops.slice().sort(function(a,b){ return (b.acc-a.acc) || (a.missed-b.missed); }).slice(0,3);
  const revision = tops.filter(function(t){ return t.state === "revision" || t.state === "weak"; })
                       .sort(function(a,b){ return b.missed - a.missed; }).slice(0,5);
  const wk = anWeek();
  const mx = Math.max.apply(null, wk.map(function(d){ return d.n; }).concat([1]));
  const c = anCards();
  const exams = (S.history||[]).filter(function(r){ return r.mode === "exam"; }).length;
  const h = [];
  h.push('<div class="backrow"><button class="iconbtn" onclick="back()">→</button><div style="font-weight:800">تحليلات</div></div>');

  h.push('<div class="card"><div class="spread"><div><div style="font-weight:800">التغطية</div><div class="mut2" style="font-size:12px">'+o.uniq+' من '+o.total+' سؤال اتلمس</div></div><div class="ring" style="--p:'+o.cov+'"><span>'+o.cov+'%</span></div></div>');
  h.push('<div class="hr"></div><div class="grid2">');
  h.push('<div class="stat"><div class="n">'+o.uniq+'</div><div class="l">أسئلة مختلفة</div></div>');
  h.push('<div class="stat"><div class="n">'+o.tries+'</div><div class="l">محاولات</div></div>');
  h.push('<div class="stat"><div class="n">'+o.acc+'%</div><div class="l">دقة المحاولات</div></div>');
  h.push('<div class="stat"><div class="n">'+o.latest+'%</div><div class="l">آخر إجابة صح</div></div>');
  h.push('<div class="stat"><div class="n">'+c.reviewed+'</div><div class="l">كروت راجعتها</div></div>');
  h.push('<div class="stat"><div class="n">'+exams+'</div><div class="l">امتحانات</div></div>');
  h.push('</div>');
  h.push('<div class="mut2" style="font-size:11.5px;margin-top:8px;line-height:1.7">التغطية بتتحسب من الأسئلة المختلفة بس. دقة المحاولات من كل محاولة. آخر إجابة صح حاجة تالتة خالص: بتقول آخر مرة وقفت على السؤال ده كنت صح ولا غلط. التلاتة مع بعض بيقولوا الصورة، وواحد لوحده مايقولهاش.</div></div>');

  h.push('<div class="sechead"><h3>آخر ٧ أيام</h3></div><div class="card"><div class="row" style="align-items:flex-end;gap:6px;height:78px">');
  wk.forEach(function(d){
    const hh = Math.max(3, Math.round(d.n/mx*60));
    h.push('<div style="flex:1;text-align:center"><div style="height:'+hh+'px;background:var(--teal);opacity:'+(d.n?0.85:0.18)+';border-radius:3px"></div><div class="mut2" style="font-size:9.5px;margin-top:4px">'+d.label+'</div><div class="mut2 ltr" dir="ltr" style="font-size:9px">'+d.n+'</div></div>');
  });
  h.push('</div></div>');

  h.push('<div class="sechead"><h3>بالمادة</h3></div>');
  subs.forEach(function(s){
    h.push('<div class="card tight"><div class="spread mb"><div style="font-weight:700;font-size:13px">'+esc(s.name)+'</div><div class="mut2 ltr" dir="ltr" style="font-size:11.5px">'+s.uniq+'/'+s.total+' · '+s.acc+'%</div></div><div class="bar"><i style="width:'+s.cov+'%"></i></div>');
    h.push('<div class="row" style="justify-content:space-between;margin-top:6px"><span class="mut2" style="font-size:11px">تغطية '+s.cov+'% · آخر إجابة '+s.latest+'%</span>'+anStateTag(s.state)+'</div></div>');
  });

  if(revision.length){
    h.push('<div class="sechead"><h3>مواضيع محتاجة مراجعة</h3></div><div class="card tight">');
    revision.forEach(function(t){
      h.push('<div class="row" style="justify-content:space-between;align-items:center;padding:4px 0"><span class="mut" style="font-size:12.5px">'+esc(t.name)+'</span><span class="mut2 ltr" dir="ltr" style="font-size:11.5px">'+t.acc+'% · غلط في '+t.missed+'</span></div>');
    });
    h.push('</div>');
  }
  if(weak.length){
    h.push('<div class="sechead"><h3>أضعف المواضيع</h3></div><div class="card tight">');
    weak.forEach(function(t){
      h.push('<div class="row" style="justify-content:space-between"><span class="mut" style="font-size:12.5px">'+esc(t.name)+'</span><span class="mut2 ltr" dir="ltr" style="font-size:11.5px">'+t.acc+'% · '+t.uniq+'/'+t.total+'</span></div><div class="bar"><i style="width:'+t.cov+'%"></i></div>');
    });
    h.push('</div>');
  }
  if(strong.length){
    h.push('<div class="sechead"><h3>أقوى المواضيع</h3></div><div class="card tight">');
    strong.forEach(function(t){
      h.push('<div class="row" style="justify-content:space-between"><span class="mut" style="font-size:12.5px">'+esc(t.name)+'</span><span class="mut2 ltr" dir="ltr" style="font-size:11.5px">'+t.acc+'% · '+t.uniq+'/'+t.total+'</span></div>');
    });
    h.push('</div>');
  }
  h.push('<div class="sechead"><h3>امتحانات</h3></div><div class="card tight"><div class="spread"><div style="font-weight:700;font-size:13px">'+exams+' امتحان محاكاة</div><button class="btn sm" onclick="showResults()">النتائج</button></div></div>');
  box.innerHTML = h.join("");
  STACK.push({v:"more"}); CURRENT = "more";
  window.scrollTo(0,0);
}

/* ===================== the mistakes bank =====================
   Every wrong answer is kept with what he picked, the key, the page
   and how many times it caught him. He can mark one resolved by hand,
   and the app records when a mistake is answered right later.
   ============================================================== */
function fixedMap(){ if(!S.fixed) S.fixed = {}; return S.fixed; }
function markFixed(id){
  /* resolved by hand keeps the record: the question, how often it caught him and
     the day he closed it. Nothing is deleted, so the history stays honest. */
  const w = (S.wrong||{})[id];
  if(w) w.resolved = true;
  fixedMap()[id] = {t: Date.now(), n: (w && w.n) || 1};
  save(); renderMistakes();
  toast("اتشال من الأخطاء");
}
function mistakesBySubject(){
  const rows = mistakesList();
  const by = {};
  rows.forEach(function(r){
    const s = r.q.s || "other";
    if(!by[s]) by[s] = [];
    by[s].push(r);
  });
  return by;
}
function topMissedTopics(n){
  const c = {};
  mistakesList().forEach(function(r){
    const t = (TOPICS[r.q.t]||{}).t || r.q.t;
    c[t] = (c[t]||0) + (r.m.n||1);
  });
  return Object.keys(c).map(function(k){ return {t:k, n:c[k]}; })
    .sort(function(a,b){ return b.n - a.n; }).slice(0, n||3);
}
function renderMistakes(){
  const box = $("view-mistakes"); if(!box) return;
  const rows = mistakesInScope();
  const allN = mistakesList().length;
  /* a mistake from one of his own five models carries no answer in a fresh
     session, so the key is fetched before the row can show one */
  if(!window.MID_KEYS_READY && rows.some(function(r){ return r.q && typeof r.q.a !== "number"; })){
    loadMidKeys(function(){ try{ renderMistakes(); }catch(e){} });
  }
  const fixed = mistakesResolved().length;
  const by = mistakesBySubject();
  const rep = rows.filter(function(r){ return (r.m.n||1) >= 2; }).length;
  const tops = topMissedTopics(3);
  const h = [];
  h.push('<div class="dhead"><h1 class="dh-t">'+(MIST_SCOPE ? esc(MIST_SCOPE.title) : "الأخطاء")+'</h1><p class="dh-s">'
    + (MIST_SCOPE ? 'اللي غلطت فيه هنا بس، ومعاه اللي اخترته والصفحة.' : 'كل سؤال غلطت فيه، ومعاه اللي اخترته والصفحة.')
    + '</p></div>');
  if(MIST_SCOPE) h.push('<div class="sec"><button class="drow" onclick="openMistakes(null)"><span class="line"><span class="n">كل الأخطاء</span><span class="p"><bdi dir="ltr">'+aD(allN)+'</bdi></span></span><span class="sub">أخطاء المنصة كلها في مكان واحد</span></button></div>');

  if(!rows.length){
    h.push('<div class="sec"><div class="empty"><div class="t">مفيش أخطاء مفتوحة</div>'
      + '<div class="s">كل سؤال تغلط فيه بيتسجّل هنا لوحده، ومعاه صفحته والاختيار اللي اخترته.</div>'
      + '<button onclick="go(\'quiz\')">ارجع لبنك الأسئلة</button></div></div>');
    h.push('<div class="sig"><span class="sig-m">'+icArch()+'</span><span>Mind Palace</span></div>');
    box.innerHTML = h.join(""); return;
  }

  /* one bold block: the review */
  h.push('<div class="dcont"><div class="k">مراجعة الأخطاء</div>'
    + '<div class="t">'+aCount(rows.length,"سؤال واحد","سؤالين","أسئلة","سؤال")+' · اللي غلطت فيه أكتر بييجي الأول</div>'
    + '<button class="go" onclick="startMistakes()"><span class="go-i">'+ic("continue","sm")+'</span>ابدأ المراجعة</button></div>');

  /* the figures, one strip */
  h.push('<div class="dnum">');
  h.push('<div class="dn dn-lead"><b>'+aD(rows.length)+'</b><span class="l">مفتوح</span></div>');
  h.push('<div class="dn"><b>'+aD(fixed)+'</b><span>اتصلح</span></div>');
  h.push('<div class="dn"><b>'+aD(rep)+'</b><span>متكرر</span></div>');
  h.push('<div class="dn"><b>'+aD(Object.keys(by).length)+'</b><span>مواد</span></div>');
  h.push('</div>');

  /* where they come from: the band */
  if(tops.length){
    const maxTop = tops[0].n || 1;
    h.push('<div class="dweak"><div class="sec-h"><h2>أكتر حاجة بتفلت منك</h2><span class="meta">بعدد الغلطات</span></div>');
    tops.forEach(function(x){
      h.push('<div class="row"><span class="line"><span class="n">'+esc(x.t)+'</span><span class="p">'+aD(x.n)+'</span></span>'
        + '<span class="pbar" style="--f:'+Math.round(x.n/maxTop*100)+'%"></span></div>');
    });
    h.push('</div>');
  }

  /* the list, one ruled block per subject */
  let drawn = 0;
  Object.keys(by).forEach(function(sid){
    const list = by[sid];
    h.push('<div class="sec"><div class="sec-h"><h2>'+esc(SUB(sid).name)+'</h2><span class="meta">'+aCount(list.length,"سؤال واحد","سؤالين","أسئلة","سؤال")+'</span></div>');
    list.forEach(function(r){
      if(drawn >= MIST_SHOW) return;
      drawn++;
      const q = r.q, m = r.m;
      const sec = m.sec || (TOPICS[q.t]||{}).t || "";
      const page = m.page || pageLine(q);
      const picked = (m.pick != null && q.o[m.pick] && m.pick !== q.a) ? q.o[m.pick] : "";
      const times = m.n || 1;
      h.push('<div class="mistrow">');
      if(times>1 || q.s !== sid) h.push('<div class="mist-top">'+(q.s !== sid?'<span class="tag '+tagColor(q.s)+'">'+esc(SUB(q.s).name)+'</span>':'')+(times>1?'<span class="tag amb">×'+aD(times)+'</span>':'')+'</div>');
      h.push('<div class="mist-q">'+esc(q.q)+'</div>');
      if(picked){
        h.push('<div class="mist-pick" dir="ltr"><span class="mi">'+ic("close","sm")+'</span><span>'+esc(picked)+'</span></div>');
        const whyPick = (q.why && m.pick != null && q.why[m.pick]) ? q.why[m.pick] : "";
        if(whyPick) h.push('<div class="mist-why" dir="ltr">'+esc(whyPick)+'</div>');
      }
      h.push('<div class="mist-key" dir="ltr"><span class="mi">'+ic("check","sm")+'</span><span>'+esc(q.o[q.a])+'</span></div>');
      if(q.e) h.push('<div class="mist-exp" dir="ltr">'+esc(q.e)+'</div>');
      const ref = q.src || page || sec || "";
      if(ref) h.push('<div class="mist-ref" dir="ltr">'+esc(ref)+'</div>');
      if(q.quote) h.push(quoteHtml(q));
      h.push('<div class="row mt"><button class="btn sm" onclick="markFixed(\''+r.id+'\')">عرفتها · شيلها</button></div>');
      h.push('</div>');
    });
    h.push('</div>');
  });
  if(rows.length > drawn){
    h.push('<div class="sec"><button class="drow" onclick="moreMistakes()"><span class="line"><span class="n">اعرض '+aD(Math.min(15, rows.length-drawn))+' كمان</span><span class="p">'+aD(rows.length-drawn)+'</span></span>'
      + '<span class="sub">فاضل من القائمة</span></button></div>');
  }
  h.push('<div class="sig"><span class="sig-m">'+icArch()+'</span><span>Mind Palace</span></div>');
  box.innerHTML = h.join("");
}
let MIST_SHOW = 15;
function moreMistakes(){ MIST_SHOW += 15; renderMistakes(); }

/* ===================== flashcards =====================
   A light Leitner ladder: five boxes, four ratings, and a due date
   that moves with the rating. New, due, difficult and mastered are
   counted from the record, never guessed.
   ====================================================== */
const BOX_DAYS = [0, 1, 3, 7, 16, 35];
/* reading a card is a question, not a change: peek returns a default for a card
   that was never reviewed, and writes nothing. A record exists only after a real
   review, which is why "reviewed" can never count a card he merely looked at. */
function cardState(id){ return STORE.peekCard(S, id); }
function cardTouch(id){ return STORE.ensureCard(S, id); }
function cardsReviewed(){ return STORE.reviewedCards(S); }
function cardIsMastered(st){ return st.box >= 4; }
function cardIsDifficult(st){ return st.n > 0 && (st.lapses >= 2 || (st.box <= 1 && st.lapses >= 1)); }
function cardDue(st){ return st.due && st.due <= Date.now(); }
/* a card belongs to a subject even when its topic id has no entry in TOPICS
   (the physiology and microbiology lecture decks were generated with lecture
   ids the notes never published). The subject is read from the topic id's own
   prefix, so every card lands in a row and the rows add up to the deck. */
function cardSubj(c){
  const t = TOPICS[c.t];
  if(t && t.s) return t.s;
  const id = String(c.t || "");
  let best = "";
  if(typeof SUBJECTS !== "undefined") SUBJECTS.forEach(function(s){ if(s.id && id.indexOf(s.id) === 0 && s.id.length > best.length) best = s.id; });
  return best;
}
function cardBuckets(){
  let fresh = 0, due = 0, hard = 0, done = 0;
  CARDS.forEach(function(c){
    const st = cardState(c.id);
    if(!st.n){ fresh++; return; }
    if(cardIsMastered(st)) done++;
    else if(cardIsDifficult(st)) hard++;
    if(cardDue(st)) due++;
  });
  return {fresh:fresh, due:due, hard:hard, done:done, total:CARDS.length};
}
function cardsDailyTarget(){ return (S.goal || 20); }
/* The daily target is his: a number he sets, kept in his saved progress, so it
   survives a reload and rides the same account sync as the rest of his state.
   It can go down as easily as up, and there is always a way back to the default. */
const GOAL_DEFAULT = 20, GOAL_MIN = 1, GOAL_MAX = 300;
function goalToday(){ return (S.days && S.days[todayKey()]) || 0; }
function setGoal(n){
  var v = Math.round(Number(n));
  if(!isFinite(v)) return;
  S.goal = Math.max(GOAL_MIN, Math.min(GOAL_MAX, v));
  save();
  var num = document.getElementById("goalNum"); if(num) num.textContent = aD(S.goal);
  var sub = document.getElementById("goalSub");
  if(sub) sub.textContent = "النهاردة: " + aD(goalToday()) + " من " + aD(S.goal);
  var bar = document.getElementById("goalBar");
  if(bar) bar.style.width = Math.min(100, Math.round(goalToday() / Math.max(1, S.goal) * 100)) + "%";
  var chips = document.querySelectorAll("[data-goal]");
  for(var i = 0; i < chips.length; i++){
    chips[i].classList.toggle("primary", Number(chips[i].getAttribute("data-goal")) === S.goal);
  }
  var def = document.getElementById("goalDefault");
  if(def) def.style.display = (Number(S.goal) === GOAL_DEFAULT) ? "none" : "";
}
function goalDone(){
  closeModal();
  try{ go(CURRENT, null, false); }catch(e){}
  toast("الهدف اليومي: " + aD(S.goal||GOAL_DEFAULT) + " سؤال");
}
/* ---- what has landed: a short dated list, newest first ---- */
function newsList(){
  var list = (typeof NEWS !== "undefined" ? NEWS.slice() : []);
  list.sort(function(a, b){ return String(b.d).localeCompare(String(a.d)); });
  return list;
}
function newsDate(d){
  var t = String(d || "");
  var day = t.slice(8, 10), mon = t.slice(5, 7), hh = t.slice(11, 13), mm = t.slice(14, 16);
  var months = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  var m = months[Math.max(0, Math.min(11, parseInt(mon, 10) - 1))] || "";
  var h = parseInt(hh, 10), ap = h >= 12 ? "م" : "ص";
  h = h % 12; if(h === 0) h = 12;
  return aD(parseInt(day, 10)) + " " + m + " · " + aD(h) + ":" + aD(String(mm).padStart(2, "0")) + " " + ap;
}
function openNews(){
  var list = newsList();
  var h = [];
  h.push('<div class="spread mb"><div><div style="font-weight:800;font-size:16px">الجديد على المنصة</div>'
    + '<div class="mut2" style="font-size:12.5px">' + aD(list.length) + ' تحديث · الأحدث الأول</div></div>'
    + '<button class="iconbtn" onclick="closeModal()">' + ic('close','sm') + '</button></div>');
  if(!list.length) h.push('<div class="mut">لسه مفيش جديد.</div>');
  list.forEach(function(n){
    h.push('<div class="card tight" style="margin-top:8px">');
    h.push('<div class="row" style="justify-content:space-between;align-items:center;gap:8px">'
      + '<span class="tag" style="font-size:11px">' + esc(n.tag || "المنصة") + '</span>'
      + '<span class="mut2" style="font-size:11.5px">' + newsDate(n.d) + '</span></div>');
    h.push('<div style="font-weight:800;font-size:14.5px;margin-top:6px">' + esc(n.t) + '</div>');
    if(n.b) h.push('<div class="mut" style="font-size:12.5px;line-height:1.7;margin-top:3px">' + esc(n.b) + '</div>');
    h.push('</div>');
  });
  h.push('<div class="row mt"><button class="btn wide ghost" onclick="closeModal()">قفل</button></div>');
  openModal(h.join(""));
}
function openGoalEditor(){
  var goal = S.goal || GOAL_DEFAULT, today = goalToday();
  var pct = Math.min(100, Math.round(today / Math.max(1, goal) * 100));
  var h = [];
  h.push('<div class="spread mb"><div><div style="font-weight:800;font-size:16px">الهدف اليومي</div>'
    + '<div class="mut2" id="goalSub" style="font-size:12.5px">النهاردة: ' + aD(today) + ' من ' + aD(goal) + '</div></div>'
    + '<button class="iconbtn" onclick="goalDone()">' + ic('close','sm') + '</button></div>');
  h.push('<div class="row" style="align-items:center;justify-content:space-between;gap:10px">'
    + '<button class="btn" style="min-width:56px" onclick="setGoal((S.goal||' + GOAL_DEFAULT + ') - 5)" aria-label="أقل">−</button>'
    + '<div style="text-align:center"><div id="goalNum" style="font-size:36px;font-weight:850;line-height:1">' + aD(goal) + '</div>'
    + '<div class="mut2" style="font-size:11.5px">سؤال في اليوم</div></div>'
    + '<button class="btn" style="min-width:56px" onclick="setGoal((S.goal||' + GOAL_DEFAULT + ') + 5)" aria-label="أكتر">+</button></div>');
  h.push('<div class="bar" style="margin-top:14px"><i id="goalBar" style="width:' + pct + '%"></i></div>');
  h.push('<div class="row wrap mt">');
  [10,20,30,40,50,60].forEach(function(n){
    h.push('<button class="btn sm' + (n === goal ? ' primary' : '') + '" data-goal="' + n + '" onclick="setGoal(' + n + ')">' + aD(n) + '</button>');
  });
  h.push('</div>');
  h.push('<div class="row mt"><button class="btn wide ghost" id="goalDefault" onclick="setGoal(' + GOAL_DEFAULT + ')" style="' + (Number(goal) === GOAL_DEFAULT ? 'display:none' : '') + '">رجّع الافتراضي (' + aD(GOAL_DEFAULT) + ')</button></div>');
  h.push('<div class="row mt"><button class="btn primary wide" onclick="goalDone()">تم</button></div>');
  openModal(h.join(""));
}
function cardsToday(){
  return CARDS.filter(function(c){ const st = cardState(c.id); return st.n > 0 && st.last && new Date(st.last).toDateString() === new Date().toDateString(); }).length;
}
function rate(k){
  /* 0 again · 1 hard · 2 good · 3 easy */
  const c = CARDS.find(function(x){ return x.id === FC.ids[FC.i]; });
  if(!c) return;
  const st = cardTouch(c.id);
  const day = 86400000;
  st.n = (st.n||0) + 1;
  st.last = Date.now();
  if(k === 0){
    st.box = 0; st.lapses = (st.lapses||0) + 1;
    st.due = Date.now() + 10 * 60000;          /* back in ten minutes, same session */
  } else if(k === 1){
    st.box = Math.max(1, st.box);
    st.due = Date.now() + Math.max(1, Math.round((BOX_DAYS[st.box]||1) * 0.6)) * day;
  } else if(k === 2){
    st.box = Math.min(5, st.box + 1);
    st.due = Date.now() + (BOX_DAYS[st.box] || 1) * day;
  } else {
    st.box = Math.min(5, st.box + 2);
    st.due = Date.now() + (BOX_DAYS[st.box] || 1) * day;
  }
  st.hist.push({t:Date.now(), k:k});
  if(st.hist.length > 40) st.hist = st.hist.slice(-40);
  save();
  FC.flipped = false;
  FC.i++;
  if(FC.i >= FC.ids.length){
    FC = null; S.cardRun = null; save();
    toast("خلصت الجلسة"); renderCards(); return;
  }
  if(S.cardRun){ S.cardRun.i = FC.i; S.cardRun.ok = FC.ok; save(); }
  renderCards();
}
function startBucket(which){
  if(!whenBank(function(){ startBucket(which); })) return;
  const list = CARDS.filter(function(c){
    const st = cardState(c.id);
    if(which === "due") return cardDue(st) && st.n;
    if(which === "new") return !st.n;
    if(which === "hard") return cardIsDifficult(st);
    if(which === "done") return cardIsMastered(st);
    return true;
  });
  if(!list.length){ toast("مفيش كروت في القسم ده"); return; }
  startCards(list, which === "due" ? "مستحقة" : which === "new" ? "كروت جديدة" : which === "hard" ? "كروت صعبة" : which === "done" ? "اتقنت" : "كل الكروت");
}
function resumeCards(){
  const r = S.cardRun;
  if(!r || !r.ids || !r.ids.length || r.i >= r.ids.length){ S.cardRun = null; save(); toast("مفيش جلسة كروت ناقصة"); return; }
  FC = {ids:r.ids.slice(), i:r.i, flipped:false, title:r.title || "كاردز", ok:r.ok || 0};
  go("cards");
}
function agoPlural(n, one, two, few, many){
  if(n === 1) return one;
  if(n === 2) return two;
  return aD(n) + " " + (n <= 10 ? few : many);
}
function agoAr(t){
  if(!t) return "";
  const m = Math.round((Date.now() - t) / 60000);
  if(m < 1) return "دلوقتي";
  if(m < 60) return "من " + agoPlural(m, "دقيقة", "دقيقتين", "دقايق", "دقيقة");
  const hr = Math.round(m / 60);
  if(hr < 24) return "من " + agoPlural(hr, "ساعة", "ساعتين", "ساعات", "ساعة");
  const d = Math.round(hr / 24);
  if(d === 1) return "امبارح";
  return "من " + agoPlural(d, "يوم", "يومين", "أيام", "يوم");
}
function renderCards(){
  const box = $("view-cards"); if(!box) return;
  if(!FC){
    const b = cardBuckets();
    const tgt = cardsDailyTarget(), today = cardsToday();
    const pct = Math.min(100, Math.round(today / Math.max(1,tgt) * 100));
    const h = [];
    h.push('<div class="dhead"><h1 class="dh-t">الكروت</h1><p class="dh-s">'+aCount(b.total,"كارت","كارتين","كروت","كارت")+' في الديك · '+aCount(b.due,"واحد مستحق","اتنين مستحقين","مستحقين","مستحق")+' النهاردة</p></div>');

    /* a remembered deck whose cards are no longer in the app is dropped, not offered */
    if(S.cardRun && S.cardRun.ids){
      const alive = S.cardRun.ids.filter(function(id){ return CARDS.some(function(c){ return c.id === id; }); });
      if(alive.length !== S.cardRun.ids.length){ S.cardRun = null; save(); }
    }

    /* one bold block: what is due */
    h.push('<div class="dcont"><div class="k">مراجعة المستحق</div>'
      + '<div class="t">'+(b.due ? aCount(b.due,"كارت واحد","كارتين","كروت","كارت")+' مستحق دلوقتي' : 'مفيش كروت مستحقة النهاردة')+'</div>'
      + '<div class="pbar" style="--f:'+pct+'%" role="img" aria-label="'+aP(pct)+' من هدف النهاردة"></div>'
      + '<button class="go" onclick="startBucket(\''+(b.due ? 'due' : 'new')+'\')"><span class="go-i">'+ic("continue","sm")+'</span>'+(b.due ? 'ابدأ المراجعة' : 'ابدأ كروت جديدة')+'</button></div>');

    /* the figures, one ruled strip */
    h.push('<div class="dnum">');
    h.push('<div class="dn dn-lead"><span class="dn-i">'+ic("chart","sm")+'</span><b class="ltr" dir="ltr">'+pairL(aD(today),aD(tgt))+'</b><span class="l">هدف النهاردة</span></div>');
    h.push('<div class="dn"><b>'+aD(b.fresh)+'</b><span>جديد</span></div>');
    h.push('<div class="dn"><b>'+aD(b.due)+'</b><span>مستحق</span></div>');
    h.push('<div class="dn"><b>'+aD(b.done)+'</b><span>اتقنته</span></div>');
    h.push('</div>');

    if(S.cardRun && S.cardRun.ids && S.cardRun.ids.length && S.cardRun.i < S.cardRun.ids.length){
      const r = S.cardRun;
      h.push('<div class="sec"><div class="sec-h"><h2>جلسة ناقصة</h2></div>');
      h.push('<button class="drow" onclick="resumeCards()"><span class="line"><span class="n">'+esc(r.title||"كاردز")+'</span><span class="p">'+frac(r.i+1,r.ids.length)+'</span></span>'
        + '<span class="sub">كمّل من الكارت اللي وقفت عنده</span></button></div>');
    }

    /* the decks, ruled */
    h.push('<div class="sec"><div class="sec-h"><h2>ابدأ منين</h2></div>');
    [["due","مراجعة المستحق",b.due,"اللي ميعاده جه"],
     ["new","كروت جديدة",b.fresh,"ما شفتهاش قبل كده"],
     ["hard","الكروت الصعبة",b.hard,"اللي بتفلت منك"],
     ["all","كل الكروت",b.total,"عشوائي من كل حاجة"]].forEach(function(x){
      h.push('<button class="drow'+(x[2] ? '' : ' drow-empty')+'" onclick="startBucket(\''+x[0]+'\')">'
        + '<span class="line"><span class="n">'+x[1]+'</span><span class="p">'+aD(x[2])+'</span></span>'
        + '<span class="sub">'+x[3]+'</span></button>');
    });
    h.push('</div>');

    /* by subject, ruled, with the share of the deck */
    h.push('<div class="sec"><div class="sec-h"><h2>بالمادة</h2><span class="meta">'+aCount(b.total,"كارت","كارتين","كروت","كارت")+'</span></div>');
    let anySub = false;
    SUBJECTS.forEach(function(s){
      const n = CARDS.filter(function(c){ return cardSubj(c) === s.id; }).length;
      if(!n) return;
      anySub = true;
      const share = b.total ? Math.round(n / b.total * 100) : 0;
      h.push('<button class="drow" onclick="cardsSubject(\''+s.id+'\')">'
        + '<span class="line"><span class="n">'+esc(s.name)+'</span><span class="p">'+aD(n)+'</span></span>'
        + '<span class="pbar" style="--f:'+share+'%"></span>'
        + '<span class="sub">'+aP(share)+' من الديك</span></button>');
    });
    const loose = CARDS.filter(function(c){ return !cardSubj(c); }).length;
    if(loose){
      anySub = true;
      h.push('<button class="drow" onclick="startCards(CARDS.filter(function(c){ return !cardSubj(c); }),\'كروت من غير مادة\')">'
        + '<span class="line"><span class="n">من غير مادة</span><span class="p">'+aD(loose)+'</span></span>'
        + '<span class="sub">كروت لسه مربوطة بمحاضرة مش موجودة</span></button>');
    }
    if(!anySub) h.push('<div class="empty"><div class="t">مفيش كروت بعد</div><div class="s">الكروت بتتولد من المواضيع اللي بتذاكرها.</div></div>');
    h.push('</div>');

    const last = CARDS.map(function(c){ return {c:c, st:cardState(c.id)}; })
      .filter(function(x){ return x.st.n > 0 && x.st.last; })
      .sort(function(a,b){ return b.st.last - a.st.last; }).slice(0,4);
    if(last.length){
      h.push('<div class="sec"><div class="sec-h"><h2>آخر اللي راجعته</h2><span class="meta">بالبوكس</span></div>');
      last.forEach(function(x){
        h.push('<div class="drow drow-static"><span class="line"><span class="n ltr" dir="ltr">'+esc(String(x.c.f||"").slice(0,64))+'</span><span class="p"><bdi>'+aD((x.st.box||0)+1)+' من ٦</bdi></span></span>'
          + '<span class="sub">'+esc(cardSubj(x.c) ? SUB(cardSubj(x.c)).name : "من غير مادة")+' · '+agoAr(x.st.last)+'</span></div>');
      });
      h.push('</div>');
    }
    h.push('<div class="sig"><span class="sig-m">'+icArch()+'</span><span>Mind Palace</span></div>');
    box.innerHTML = h.join("");
    return;
  }
  const c = CARDS.find(function(x){ return x.id === FC.ids[FC.i]; });
  if(!c){ FC = null; renderCards(); return; }
  const st = cardState(c.id);
  const h = [];
  const tp = TOPICS[c.t] ? TOPICS[c.t].t : FC.title;
  h.push('<div class="qhead"><div class="grow"><div class="mut2" style="font-size:12.5px">'+pairL(aD(FC.i+1),aD(FC.ids.length))+' · '+esc(FC.title)+'</div><div class="fcgroup">'+esc(tp)+'</div></div><button class="iconbtn" onclick="FC=null;renderCards()">'+ic('close')+'</button></div>');
  h.push('<div class="flash '+(FC.flipped?"flipped":"")+'" onclick="cardTap()" ontouchstart="swStart(event)" ontouchend="swEnd(event)"><div class="inner">');
  h.push('<div class="face"><div class="lb">سؤال</div><div class="q" dir="ltr">'+esc(c.f)+'</div><div class="mut2" style="font-size:12px;margin-top:auto">اضغط للكشف</div></div>');
  h.push('<div class="face back"><div class="lb">إجابة</div><div class="a" dir="ltr">'+esc(c.b)+'</div></div>');
  h.push('</div></div>');
  if(FC.flipped){
    h.push('<div class="grid2 mt"><button class="btn" onclick="rate(0)">تاني</button><button class="btn" onclick="rate(1)">صعب</button><button class="btn" onclick="rate(2)">كويس</button><button class="btn primary" onclick="rate(3)">سهل</button></div>');
    h.push('<div class="mut2" style="font-size:11.5px;text-align:center;margin-top:6px">الصندوق '+aD((st.box||0)+1)+' من ٦ · راجعته '+aD(st.n||0)+' مرة</div>');
  } else {
    h.push('<div class="row mt"><button class="btn wide primary" onclick="cardTap()">اعرض الإجابة</button></div>');
  }
  h.push('<div class="fchint">اضغط على الكارت يقلب · اسحب شمال لللي بعده · اسحب يمين تعيده</div>');
  box.innerHTML = h.join("");
}

/* ===================== the plan for today =====================
   One card that answers "what should I study next?" from what the app
   actually recorded: cards that are due, the weakest topic, questions
   never attempted, open mistakes, then a short mixed set.
   ============================================================== */
function planSteps(){
  const b = (typeof cardBuckets === "function") ? cardBuckets() : {due:0};
  const unseen = ALLQ.filter(function(q){ return !q.sweep && !S.seenQ[q.id]; }).length;
  const wrong = AN.mistakes(S, BYID).filter(function(r){ return r.open; }).length;
  const acc = (typeof anTopics === "function") ? anTopics().filter(function(t){ return t.uniq >= 2; }) : [];
  const weak = acc.length ? acc.slice().sort(function(x,y){ return x.acc - y.acc; })[0] : null;
  const steps = [
    {n:1, t:"راجع الكروت المستحقة", c:b.due ? b.due+" كارد" : "مفيش مستحق", on:!!b.due, go:"startBucket('due')"},
    {n:2, t:"راجع أضعف موضوع", c: weak ? (weak.name+" · "+weak.acc+"%") : "لسه مفيش بيانات", on:!!weak, go: weak ? "quizTopic('"+weak.t+"')" : ""},
    {n:3, t:"حل أسئلة ما اتحلتش", c: unseen ? unseen+" سؤال" : "خلصت البنك", on:!!unseen, go:"startMode('coverage')"},
    {n:4, t:"راجع أخطاءك", c: wrong ? wrong+" سؤال" : "مفيش أخطاء", on:!!wrong, go:"openMistakes()"},
    {n:5, t:"اختبار قصير مختلط", c:"٢٠ سؤال · شرح فوري", on:true, go:"startMode('mixed')"}
  ];
  return steps;
}
function planCard(){
  const steps = planSteps();
  const open = steps.filter(function(s){ return s.on; }).length;
  const h = [];
  h.push('<div class="card"><div class="spread mb"><div><div style="font-weight:800">خطة النهاردة</div><div class="mut2" style="font-size:12px">'+open+' خطوة من '+steps.length+' مستنية</div></div></div>');
  steps.forEach(function(s){
    h.push('<div class="row" style="justify-content:space-between;align-items:center;padding:7px 0;border-top:1px solid var(--line)">'
      + '<div class="row" style="gap:8px;align-items:center"><span class="tag'+(s.on?' amb':'')+'" style="min-width:22px;justify-content:center">'+s.n+'</span>'
      + '<span class="'+(s.on?'':'mut2')+'" style="font-size:13px;font-weight:700">'+esc(s.t)+'</span></div>'
      + (s.on ? '<button class="btn sm" onclick="'+s.go+'">ابدأ</button>' : '<span class="mut2" style="font-size:11.5px">'+esc(s.c)+'</span>')
      + '</div>');
  });
  h.push('</div>');
  return h.join("");
}
try{ window.PLAN = {card: planCard, steps: planSteps}; }catch(e){}

/* ================= Practical: identification, spot diagnosis, timed exam =================
   Everything here runs on the images already in data/practical.js. Nothing is invented:
   the correct answer is the image's own title, and the three distractors are other
   images' titles from the same set. Option order is fixed (alphabetical by title), so
   the letters a student saw on an image stay the same the next time he meets it. */

const PRAC = {run:null, timer:null, zoom:1};

/* An item exists only where the source names the thing the figure shows. PRAC_IDS holds
   those items; every one is a histology slide whose own labels name the structure.
   Images with no such name stay in the gallery and the pin drills, never in the exam. */
function pracPool(set){
  const out = [];
  if(set === "histo" || set === "both"){
    PRAC_IDS.forEach(function(it){
      const sl = SLIDES[it.n - 1];
      if(!sl) return;
      out.push({key:"histo-"+it.n, n:it.n, q:it.q, a:it.a, d:it.d, img:sl.img, set:"histo", p:it.n});
    });
  }
  return out;
}
function pracNoItem(){
  return SLIDES.length + SLIDES_ANAT.length - PRAC_IDS.length;
}

/* the same image always gets the same four letters: the correct one sits at n % 4 */
function pracOptions(item){
  const slot = item.n % 4;
  const opts = [];
  let di = 0;
  for(let i = 0; i < 4; i++){
    if(i === slot) opts.push(item.a);
    else opts.push(item.d[di++]);
  }
  return {opts: opts, idx: slot};
}

function pracSetName(set){
  return set === "anat" ? "لوحات الأناتومي" : set === "histo" ? "شرائح الهيستولوجي" : "الاتنين مع بعض";
}

function pracHome(){
  const box = $("view-practical");
  if(!box) return;
  if(PRAC.run){ pracPaint(); return; }
  const nA = SLIDES_ANAT.length, nH = SLIDES.length, nD = DRILLS.length;
  const runs = (S.pracRuns || []);
  const best = runs.length ? Math.max.apply(null, runs.map(function(r){ return r.pct; })) : 0;
  const h = [];
  h.push('<div class="hero hero-sm"><h1>العملي</h1><p class="mut" style="font-size:13px;margin-top:6px">صور من لوحات الأناتومي وشرائح الهيستولوجي، تتعرّف عليها وتتشخّصها، ومعاك امتحان عملي بوقت.</p></div>');
  const nQ = pracPool("both").length;
  h.push('<div class="grid3 mb"><div class="stat"><div class="n">'+nA+'</div><div class="l">لوحات أناتومي</div></div><div class="stat"><div class="n">'+nH+'</div><div class="l">شرائح هيستولوجي</div></div><div class="stat"><div class="n">'+nD+'</div><div class="l">تمارين دبابيس</div></div></div>');

  h.push('<div class="sechead"><h3>امتحان العملي</h3><span class="mut2" style="font-size:12px">'+(runs.length ? 'أعلى نتيجة ' + best + '%' : 'لسه ما جربتش')+'</span></div>');
  h.push('<div class="card"><div style="font-weight:800;font-size:14.5px;margin-bottom:4px">صورة، وأربع أسماء، وواحد صح</div>'
    + '<div class="mut" style="font-size:12.5px;margin-bottom:10px">الصور بتتختار عشوائي من المجموعة اللي تختارها، والاختيارات ثابتة لكل صورة. في الآخر بتشوف غلطت في إيه.</div>'
    + '<div class="row wrap" style="gap:8px">'
    + '<button class="btn primary sm" onclick="startPrac(\'both\',10,true)">10 صور بوقت</button>'
    + '<button class="btn sm" onclick="startPrac(\'both\',20,true)">20 صورة بوقت</button>'
    + '<button class="btn sm" onclick="startPrac(\'both\',0,false)">كل الصور</button>'
    + '</div>'
    + '<div class="row wrap mt" style="gap:8px">'
    + '<button class="btn sm" onclick="startPrac(\'anat\',10,false)">أناتومي بس</button>'
    + (pracPool("histo").length ? '<button class="btn sm" onclick="startPrac(\'histo\',10,false)">هيستولوجي بس</button>' : '')
    + '</div>'
    + '<div class="mut2" style="font-size:11.5px;margin-top:8px">'+nQ+' سؤال تعرّف من شرائح الهيستولوجي، كل واحد ليه إجابة حقيقية من الملزمة وتلات اختيارات من نفس النوع. '
    + pracNoItem()+' صورة تانية في المعرض وتمارين الدبابيس بس، لأن المصدر مش مسمّي فيها تركيب معيّن.'
    + '</div></div>');

  if(runs.length){
    h.push('<div class="sechead"><h3>محاولاتك</h3><span class="mut2" style="font-size:12px">'+runs.length+'</span></div>');
    h.push('<div class="card tight">');
    runs.slice(0, 8).forEach(function(r){
      const d = new Date(r.ts);
      const when = d.getDate() + "/" + (d.getMonth() + 1) + " · " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
      h.push('<div class="row" style="justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--line2)">'
        + '<span class="mut" style="font-size:12.5px">'+pracSetName(r.set)+' · '+r.total+' صورة</span>'
        + '<span class="mut2" style="font-size:12px">'+r.correct+'/'+r.total+' · '+r.pct+'% · '+when+'</span></div>');
    });
    h.push('</div>');
  }

  if(nD){
    h.push('<div class="sechead"><h3>تحديد الدبابيس</h3></div>');
    DRILLS.forEach(function(d){
      h.push('<div class="card"><div class="row"><div class="grow"><div style="font-weight:700">'+esc(d.t)+'</div><div class="mut2" style="font-size:12px">'+d.pins+' دبوس · سمّي كل تركيب بصوت عالي وبعدين اكشف</div></div><button class="btn primary sm" onclick="openDrill(\''+d.id+'\')">ابدأ</button></div></div>');
    });
  }

  h.push('<div class="sechead"><h3>لوحات الأناتومي</h3><span class="mut2" style="font-size:12px">'+nA+'</span></div>');
  SLIDES_ANAT.forEach(function(sl){ h.push(slideCard(sl)); });
  h.push('<div class="sechead"><h3>شرائح الهيستولوجي</h3><span class="mut2" style="font-size:12px">'+nH+'</span></div>');
  h.push('<div class="mut" style="font-size:12.5px;margin-bottom:10px">من ملزمة د. آية عبد الستار. دوس على أي صورة تكبّرها.</div>');
  SLIDES.forEach(function(sl){ h.push(slideCard(sl)); });
  h.push('<div class="sig">Mind Palace</div>');
  box.innerHTML = h.join("");
  window.scrollTo(0, 0);
}

function startPrac(set, count, timed){
  const pool = pracPool(set);
  if(!pool.length){ toast("مفيش صور في المجموعة دي"); return; }
  const order = pool.map(function(_, i){ return i; });
  for(let i = order.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = order[i]; order[i] = order[j]; order[j] = t; }
  const n = count && count < pool.length ? count : pool.length;
  const items = order.slice(0, n).map(function(i){ return pool[i]; });
  PRAC.run = {set:set, items:items, i:0, answers:[], started:Date.now(), timed:!!timed, limit: timed ? n * 45 * 1000 : 0, done:false};
  pracPaint();
}

function pracPaint(){
  const box = $("view-practical");
  if(!box) return;
  const r = PRAC.run;
  if(!r) return pracHome();
  if(r.done) return pracResult();
  const it = r.items[r.i];
  const o = pracOptions(it);
  const ans = r.answers[r.i];
  const prompt = it.q === "organ" ? "إيه العضو اللي في الصورة؟"
    : it.q === "figure" ? "إيه اللي بيوضحه الشكل ده؟"
    : "إيه التركيب اللي في الصورة؟";
  const h = [];
  h.push('<div class="spread mb"><button class="iconbtn" onclick="quitPrac()">'+ic("close","sm")+'</button>'
    + '<div class="mut2" style="font-size:12px">صورة '+(r.i + 1)+' من '+r.items.length+'</div>'
    + '<div class="mut2" id="pracTimer" style="font-size:12px">'+(r.timed ? pracClock() : "")+'</div></div>');
  h.push('<div class="card tight" style="margin-bottom:10px"><img src="'+it.img+'" alt="slide" style="width:100%;height:auto;display:block;border-radius:4px;border:1px solid var(--line2)" onclick="pracZoomOpen()">'
    + '<div class="row" style="justify-content:space-between;margin-top:6px"><span class="mut2" style="font-size:11.5px">دوس على الصورة تكبّرها</span><button class="btn sm" onclick="pracZoomOpen()">تكبير</button></div></div>');
  h.push('<div style="font-weight:800;font-size:14px;margin-bottom:8px">'+prompt+'</div>');
  o.opts.forEach(function(txt, idx){
    let cls = "opt";
    if(ans){
      if(idx === o.idx) cls += " correct";
      else if(idx === ans.pick) cls += " wrong";
    }
    h.push('<button class="'+cls+'"'+(ans ? " disabled" : "")+' onclick="pracAnswer('+idx+')"><span class="k">'+["A","B","C","D"][idx]+'</span><span class="ltr" dir="ltr" style="text-align:left;unicode-bidi:isolate">'+esc(txt)+'</span></button>');
  });
  if(ans){
    const ok = ans.pick === o.idx;
    h.push('<div class="card tight mt" style="border-color:'+(ok ? "var(--teal)" : "#C2410C")+'">'
      + '<div style="font-weight:800;font-size:13.5px">'+(ok ? "صح" : "غلط")+'</div>'
      + '<div class="mut" style="font-size:12.5px;margin-top:3px">الصح: '+esc(it.a)+'</div>'
      + '<div class="mut2" style="font-size:11.5px;margin-top:3px">شريحة هيستولوجي من الملزمة</div></div>');
    h.push('<button class="btn primary wide mt" onclick="pracNext()">'+(r.i + 1 < r.items.length ? "الصورة اللي بعدها" : "شوف النتيجة")+'</button>');
  }
  box.innerHTML = h.join("");
  window.scrollTo(0, 0);
  pracTick();
}

function pracClock(){
  const r = PRAC.run;
  if(!r || !r.timed) return "";
  const left = Math.max(0, Math.round((r.limit - (Date.now() - r.started)) / 1000));
  return Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
}

function pracTick(){
  if(PRAC.timer){ clearInterval(PRAC.timer); PRAC.timer = null; }
  const r = PRAC.run;
  if(!r || !r.timed || r.done) return;
  PRAC.timer = setInterval(function(){
    const el = $("pracTimer");
    if(el) el.textContent = pracClock();
    if(PRAC.run && PRAC.run.timed && Date.now() - PRAC.run.started >= PRAC.run.limit){
      clearInterval(PRAC.timer); PRAC.timer = null;
      pracFinish(true);
    }
  }, 1000);
}

function pracAnswer(idx){
  const r = PRAC.run;
  if(!r || r.answers[r.i]) return;
  const it = r.items[r.i];
  const o = pracOptions(it);
  r.answers[r.i] = {pick:idx, ok:idx === o.idx};
  pracPaint();
}

function pracNext(){
  const r = PRAC.run;
  if(!r) return;
  if(r.i + 1 < r.items.length){ r.i++; pracPaint(); }
  else pracFinish(false);
}

function pracFinish(ranOut){
  const r = PRAC.run;
  if(!r) return;
  if(PRAC.timer){ clearInterval(PRAC.timer); PRAC.timer = null; }
  r.done = true;
  r.ranOut = !!ranOut;
  const total = r.items.length;
  let correct = 0;
  r.items.forEach(function(it, i){ if(r.answers[i] && r.answers[i].ok) correct++; });
  r.correct = correct;
  r.pct = total ? Math.round(correct / total * 100) : 0;
  r.secs = Math.round((Date.now() - r.started) / 1000);
  S.pracRuns = S.pracRuns || [];
  S.pracRuns.unshift({ts:Date.now(), set:r.set, total:total, correct:correct, pct:r.pct, secs:r.secs, timed:r.timed});
  S.pracRuns = S.pracRuns.slice(0, 20);
  save();
  pracResult();
}

function pracResult(){
  const box = $("view-practical");
  const r = PRAC.run;
  if(!box || !r) return;
  const h = [];
  h.push('<div class="hero hero-sm" style="text-align:center"><h1>'+r.pct+'%</h1><p class="mut" style="font-size:13px">'+r.correct+' من '+r.items.length+' صح · '+Math.floor(r.secs / 60)+':'+String(r.secs % 60).padStart(2, "0")+(r.ranOut ? " · خلص الوقت" : "")+'</p></div>');
  h.push('<div class="row wrap" style="gap:8px"><button class="btn primary grow" onclick="startPrac(\''+r.set+'\','+(r.items.length)+','+(r.timed ? "true" : "false")+')">امتحان تاني</button><button class="btn grow" onclick="quitPrac()">رجوع للعملي</button></div>');
  h.push('<div class="sechead"><h3>المراجعة</h3><span class="mut2" style="font-size:12px">'+r.items.length+' صورة</span></div>');
  r.items.forEach(function(it, i){
    const a = r.answers[i];
    const ok = a && a.ok;
    const o = pracOptions(it);
    h.push('<div class="card tight" style="margin-bottom:8px"><div class="spread mb"><span class="mut2" style="font-size:11.5px">'+(it.set === "histo" ? "هيستولوجي" : "أناتومي")+' · صفحة '+it.p+'</span><span style="font-weight:800;font-size:12px;color:'+(ok ? "var(--teal)" : "#C2410C")+'">'+(a ? (ok ? "صح" : "غلط") : "متسابة")+'</span></div>'
      + '<div style="font-weight:700;font-size:13px">'+esc(it.a)+'</div>'
      + (a && !ok ? '<div class="mut2" style="font-size:11.5px;margin-top:2px">اخترت: <bdi dir="ltr">'+esc(o.opts[a.pick] || "")+'</bdi></div>' : "")
      + '<img src="'+it.img+'" alt="slide" style="width:100%;height:auto;display:block;border-radius:4px;border:1px solid var(--line2);margin-top:6px" onclick="pracZoomImg(\''+it.key+'\')"></div>');
  });
  box.innerHTML = h.join("");
  window.scrollTo(0, 0);
}

function quitPrac(){
  if(PRAC.timer){ clearInterval(PRAC.timer); PRAC.timer = null; }
  PRAC.run = null;
  pracHome();
}

/* zoom: one overlay, pinch-free but with + / − and drag-to-scroll */
function pracZoomOpen(){
  const r = PRAC.run; if(!r) return;
  pracZoomImg(r.items[r.i].key);
}
function pracZoomImg(key){
  const it = pracPool("both").filter(function(x){ return x.key === key; })[0];
  const sl = it ? null : SLIDES.concat(SLIDES_ANAT).filter(function(s){ return (s.s + "-" + s.p) === key; })[0];
  if(!it && !sl) return;
  const imgSrc = it ? it.img : sl.img;
  const cap = it ? it.a : sl.t;
  PRAC.zoom = 1;
  openModal('<div class="spread mb"><div style="font-weight:700;font-size:13px">'+esc(cap)+'</div><button class="iconbtn" onclick="closeModal()">'+ic("close","sm")+'</button></div>'
    + '<div id="pracZoomBox" style="overflow:auto;max-height:70vh;border:1px solid var(--line2);border-radius:4px"><img id="pracZoomImg" src="'+imgSrc+'" style="width:100%;height:auto;display:block;transition:width .12s"></div>'
    + '<div class="row mt" style="gap:8px;justify-content:center"><button class="btn sm" onclick="pracZoomBy(-0.5)">−</button><button class="btn sm" onclick="pracZoomBy(0.5)">+</button><button class="btn sm" onclick="pracZoomBy(0)">الحجم الأصلي</button></div>');
}
function pracZoomBy(d){
  PRAC.zoom = d === 0 ? 1 : Math.min(5, Math.max(1, PRAC.zoom + d));
  const img = $("pracZoomImg");
  if(img) img.style.width = (PRAC.zoom * 100) + "%";
}

/* ================= Backups and data safety =================
   A backup is a versioned file with the study state only. Model keys, the API model name,
   the chat log and the signed-in user are never written into it, on disk or in a file.
   Restoring never overwrites anything before showing what is inside and asking. */

const BK_VER = 2;
const BK_TAG = "mind-palace-backup";
const BK_KEY = "mp.autobak.v1";
const BK_SLOTS = 3;
const BK_SECRETS = ["aiKey", "aiModel", "chat", "user", "sbSession", "password", "token"];

function bkClean(state){
  const out = {};
  Object.keys(state || {}).forEach(function(k){
    if(BK_SECRETS.indexOf(k) >= 0) return;
    out[k] = state[k];
  });
  return out;
}

function bkSummary(state){
  const s = state || {};
  const n = function(o){ return o && typeof o === "object" ? Object.keys(o).length : 0; };
  const open = Object.keys(s.wrong || {}).filter(function(k){ return !(s.wrong[k] || {}).resolved; }).length;
  const reviewed = Object.keys(s.cards || {}).filter(function(k){ return ((s.cards[k] || {}).n || 0) > 0; }).length;
  return {
    seen: n(s.seenQ),
    wrong: open,
    cards: reviewed,
    runs: (s.history || []).length,
    prac: (s.pracRuns || []).length,
    streak: s.streak || 0
  };
}

function bkPayload(){
  return {
    app: BK_TAG,
    ver: BK_VER,
    schema: STORE_VER,
    build: (window.__BUILD || ""),
    at: new Date().toISOString(),
    summary: bkSummary(S),
    state: bkClean(S)
  };
}

function bkStamp(){
  const d = new Date();
  const p = function(x){ return String(x).padStart(2, "0"); };
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes());
}

function bkExport(){
  const payload = bkPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "mind-palace-" + bkStamp() + ".json";
  a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  const m = payload.summary;
  toast("اتنزّلت نسخة: " + m.seen + " سؤال محلول، " + m.wrong + " في الأخطاء");
}

/* ---------- automatic snapshots, kept on this device only ---------- */
function bkAutoList(){
  try{ const raw = localStorage.getItem(BK_KEY); const a = raw ? JSON.parse(raw) : []; return Array.isArray(a) ? a : []; }
  catch(e){ return []; }
}
function bkAutoWrite(list){
  try{ localStorage.setItem(BK_KEY, JSON.stringify(list.slice(0, BK_SLOTS))); return true; }
  catch(e){ return false; }
}
function bkAuto(){
  const list = bkAutoList();
  const last = list[0] ? Date.parse(list[0].at) : 0;
  const day = 24 * 3600 * 1000;
  if(last && (Date.now() - last) < day) return;
  const p = bkPayload();
  p.summary = bkSummary(S);
  list.unshift({at:p.at, ver:BK_VER, build:p.build, summary:p.summary, state:p.state});
  bkAutoWrite(list);
}
window.addEventListener("load", function(){ try{ bkAuto(); }catch(e){} });

/* ---------- reading a file ---------- */
function bkPick(){
  const inp = document.createElement("input");
  inp.type = "file";
  inp.accept = ".json,application/json";
  inp.onchange = function(){
    const f = inp.files && inp.files[0];
    if(!f) return;
    const r = new FileReader();
    r.onload = function(){
      let o = null;
      try{ o = JSON.parse(String(r.result)); }
      catch(e){ bkBad("الملف مش JSON صالح، مش هيتقرأ."); return; }
      bkOffer(o, f.name);
    };
    r.readAsText(f);
  };
  inp.click();
}

function bkBad(msg){
  openModal('<div class="spread mb"><div style="font-weight:800">مش هينفع أسترجع الملف ده</div><button class="iconbtn" onclick="closeModal()">'+ic("close","sm")+'</button></div><div class="mut" style="font-size:13px">'+esc(msg)+'</div><div class="row mt"><button class="btn wide" onclick="closeModal()">تمام</button></div>');
}

/* every check that must pass before anything is written */
function bkCheck(o){
  if(!o || typeof o !== "object" || Array.isArray(o)) return "الملف مش نسخة تقدّم.";
  const isNew = o.app === BK_TAG;
  const state = isNew ? o.state : o;
  if(!state || typeof state !== "object" || Array.isArray(state)) return "مفيش تقدّم جوّه الملف.";
  if(isNew && o.ver && o.ver > BK_VER) return "النسخة دي من إصدار أحدث من المنصة، مش هتتقرأ صح.";
  const hasAny = ["seenQ","wrong","cards","stats","history","pracRuns","days"].some(function(k){
    return state[k] && typeof state[k] === "object";
  });
  if(!hasAny) return "الملف مفيهوش أسئلة محلولة ولا أخطاء ولا كاردز.";
  /* read it exactly the way the app reads its own save: what cannot be read is
     reported instead of being written in */
  const clean = STORE.sanitize(state);
  const bad = clean.report.dropped;
  if(clean.report.buckets.seenQ && bad >= Object.keys(state.seenQ || {}).length && bad > 0){
    return "سجلات التقدّم في الملف مش مقروءة، مش هتتحوّل.";
  }
  return {ok:true, state:clean.state, at:(isNew ? o.at : null), build:(isNew ? o.build : null),
          legacy:!isNew, repaired:clean.report.repaired, dropped:bad};
}

function bkWhen(iso){
  if(!iso) return "تاريخ مش مكتوب";
  const d = new Date(iso);
  if(isNaN(d.getTime())) return "تاريخ مش مكتوب";
  const p = function(x){ return String(x).padStart(2, "0"); };
  return d.getFullYear() + "/" + p(d.getMonth() + 1) + "/" + p(d.getDate()) + " · " + p(d.getHours()) + ":" + p(d.getMinutes());
}

function bkOffer(o, name){
  const c = bkCheck(o);
  if(c !== null && c.ok !== true){ bkBad(c); return; }
  const st = c.state;
  const m = bkSummary(st);
  const mine = bkSummary(S);
  const rows = [
    ["الأسئلة المحلولة", m.seen, mine.seen],
    ["في قائمة الأخطاء", m.wrong, mine.wrong],
    ["كاردز", m.cards, mine.cards],
    ["جلسات", m.runs, mine.runs],
    ["امتحانات عملي", m.prac, mine.prac]
  ];
  let h = '<div class="spread mb"><div style="font-weight:800">النسخة اللي في الملف</div><button class="iconbtn" onclick="closeModal()">'+ic("close","sm")+'</button></div>';
  h += '<div class="mut2" style="font-size:11.5px;margin-bottom:8px">'+esc(name || "ملف")+' · '+(c.at ? bkWhen(c.at) : "ملف قديم من غير تاريخ")+'</div>';
  h += '<div class="card tight" style="margin-bottom:10px">';
  rows.forEach(function(r){
    h += '<div class="row" style="justify-content:space-between;padding:3px 0"><span class="mut" style="font-size:12.5px">'+r[0]+'</span><span class="mut2" style="font-size:12px">'+r[1]+' (عندك '+r[2]+')</span></div>';
  });
  h += '</div>';
  h += '<div class="mut" style="font-size:12.5px;margin-bottom:10px">'+(c.legacy ? "ده ملف تصدير قديم." : "نسخة كاملة.")+' الاختيار الآمن إننا نضيف الجديد على اللي عندك. الاستبدال بيمسح اللي على الجهاز ويحط اللي في الملف.</div>';
  h += '<div class="row wrap" style="gap:8px"><button class="btn primary grow" onclick="bkApply(\'merge\')">ضيف على اللي عندي</button>'
     + '<button class="btn danger grow" onclick="bkApply(\'replace\')">استبدل</button></div>';
  BK_PENDING = st;
  openModal(h);
}

let BK_PENDING = null;

function bkApply(mode){
  const st = BK_PENDING;
  if(!st){ closeModal(); return; }
  /* a snapshot of what is on the device right now, so the restore itself can be undone */
  const list = bkAutoList();
  const p = bkPayload();
  list.unshift({at:p.at, ver:BK_VER, build:p.build, summary:p.summary, state:p.state, why:"قبل الاسترجاع"});
  bkAutoWrite(list);
  if(mode === "replace"){
    const fresh = Object.assign(STORE.defaults(), bkClean(st), {user:S.user, theme:S.theme || st.theme, sound:(st.sound !== false)});
    const s2 = STORE.sanitize(fresh);
    S = s2.state;
    STORE.migrate(S, {bank:BANK});
    STORE.recomputeStats(S, BANK);
    try{ reconcileState(); }catch(e){}
  } else {
    mergeState(bkClean(st));
  }
  BK_PENDING = null;
  save();
  closeModal();
  try{ paintChips(); }catch(e){}
  const m = bkSummary(S);
  toast("اترجعت: " + m.seen + " سؤال محلول");
  go("home");
}

/* ---------- the panel ---------- */
function bkPanel(){
  const list = bkAutoList();
  let h = '<div class="sechead"><h3>النسخ الاحتياطي</h3><span class="mut2" style="font-size:12px">'+list.length+' نسخة على الجهاز</span></div>';
  h += '<div class="card tight">';
  h += '<div class="row" style="justify-content:space-between"><div>نزّل نسخة كاملة</div><button class="btn sm" onclick="bkExport()">تنزيل</button></div>';
  h += '<div class="hr"></div><div class="row" style="justify-content:space-between"><div>استرجع من ملف</div><button class="btn sm" onclick="bkPick()">اختار ملف</button></div>';
  h += '<div class="mut2" style="font-size:11.5px;margin-top:8px">النسخة فيها تقدّمك بس: مفيش فيها مفاتيح ولا بيانات دخول. والاسترجاع بيسألك الأول ويعرض اللي في الملف قبل أي كتابة.</div>';
  h += '</div>';
  if(list.length){
    h += '<div class="sechead"><h3>نسخ تلقائية</h3><span class="mut2" style="font-size:12px">آخر '+list.length+'</span></div>';
    h += '<div class="card tight">';
    list.forEach(function(b, i){
      const m = b.summary || bkSummary(b.state);
      h += '<div class="row" style="justify-content:space-between;align-items:center;padding:6px 0;'+(i ? 'border-top:1px solid var(--line2)' : '')+'">'
        + '<div><div style="font-weight:700;font-size:12.5px">'+bkWhen(b.at)+'</div><div class="mut2" style="font-size:11.5px">'+m.seen+' سؤال · '+m.wrong+' خطأ · '+m.cards+' كارد'+(b.why ? ' · '+esc(b.why) : '')+'</div></div>'
        + '<button class="btn sm" onclick="bkOfferSlot('+i+')">استرجع</button></div>';
    });
    h += '</div>';
  } else {
    h += '<div class="disc mt">لسه مفيش نسخة تلقائية. بتتعمل لوحدها أول ما تفتح المنصة في يوم جديد.</div>';
  }
  return h;
}

function bkOfferSlot(i){
  const b = bkAutoList()[i];
  if(!b) return;
  bkOffer({app:BK_TAG, ver:b.ver, at:b.at, build:b.build, state:b.state}, "نسخة تلقائية " + bkWhen(b.at));
}

/* the old entry points now go through the checked path */
function exportData(){ bkExport(); }
function importData(){ bkPick(); }

/* ===================== AI tutor ===================== */
const SYS_BASE = "أنت مدرّس فسيولوجيا وباثولوجي كلوية لطالب طب في السنة الثانية (منهج مصري). اشرح بالعربي المصري المبسّط مع المصطلحات الإنجليزية بين قوسين. كن دقيقاً طبياً ومختصراً: نقاط قصيرة، وأرقام واضحة. لو السؤال عن MCQ، اشرح ليه الإجابة الصح صح وليه الباقي غلط. متخترعش مصادر.";
let AI_BUSY = false;

function aiReady(){ return !!(S.aiKey && S.aiKey.trim().length > 15); }
function renderAI(){
  const box = $("view-ai");
  const h = [];
  h.push('<div class="sechead"><h3>المدرّس الذكي</h3><span class="mut2" style="font-size:12px">'+(aiReady()?"متصل":"محتاج مفتاح")+'</span></div>');
  if(!aiReady()){
    h.push('<div class="card"><div style="font-weight:800;margin-bottom:6px">'+ic('bot','sm')+' فعّل الـAI في 3 خطوات</div>');
    h.push('<ol style="padding-inline-start:20px;font-size:13.6px;color:#DCE6F5;margin:6px 0">');
    h.push('<li>افتح <span class="en">aistudio.google.com/apikey</span> وسجّل بجوجل.</li>');
    h.push('<li>اضغط <b>Create API key</b> وانسخ المفتاح.</li>');
    h.push('<li>الصقه هنا واضغط حفظ — بيتخزّن على جهازك بس.</li></ol>');
    h.push('<div class="field mt"><label>Gemini API Key</label><input type="password" id="aiKeyIn" placeholder="AIza..." autocomplete="off"></div>');
    h.push('<div class="row"><button class="btn primary grow" onclick="saveKey()">حفظ المفتاح</button><button class="btn" onclick="openModal(\'<h3 style=&quot;font-size:16px&quot;>ليه محتاج مفتاح؟</h3><p class=&quot;mut&quot; style=&quot;font-size:13.5px&quot;>الـAI بيشتغل من المتصفح مباشرة على حسابك المجاني في Google AI Studio. مفيش سيرفر بيشوف مفتاحك، ومفيش أي بيانات بتتبعت لحد. المفتاح بيتخزّن في متصفحك فقط، ولو مسحت بيانات الموقع هيتمسح.</p><button class=&quot;btn wide mt&quot; onclick=&quot;closeModal()&quot;>تمام</button>\')">ليه؟</button></div>');
    h.push('<div class="disc mt">المجاني من Google بيكفي الاستخدام الشخصي. لو خلص الحد اليومي، استنى أو استخدم مفتاح تاني.</div></div>');
  }
  h.push('<div class="aiwrap mt"><div class="msgs" id="aiMsgs"></div>');
  h.push('<div class="chips" id="aiChips">');
  ["اشرحلي الفرق بين nephritic و nephrotic","اعمللي ٥ أسئلة على ADH","ليه thiazide بيحتفظ بالكالسيوم؟","لخّصلي tubular transport في ١٠ نقط"].forEach(function(c){
    h.push('<span class="chip" onclick="quickAsk(this.textContent)">'+c+'</span>');
  });
  h.push('</div>');
  h.push('<div class="composer"><textarea id="aiIn" rows="1" placeholder="اسأل أي حاجة في الرينال…"></textarea><button class="btn primary" onclick="sendAI()">'+ic("arrow")+'</button></div>');
  if(aiReady()) h.push('<div class="row mt"><button class="btn sm ghost" onclick="clearChat()">مسح المحادثة</button><button class="btn sm ghost" onclick="changeKey()">تغيير المفتاح</button></div>');
  h.push('</div>');
  box.innerHTML = h.join("");
  paintChat();
}
function saveKey(){
  const v = ($("aiKeyIn")||{}).value || "";
  if(v.trim().length < 15){ toast("المفتاح قصير — انسخه كامل"); return; }
  S.aiKey = v.trim(); save(); toast("تمام، الـAI شغال"); renderAI();
}
function changeKey(){ S.aiKey = ""; save(); renderAI(); }
function paintChat(){
  const box = $("aiMsgs"); if(!box) return;
  if(!S.chat.length){ box.innerHTML = '<div class="msg bot"><div class="who">المدرّس الذكي</div>أهلاً، اسألني في أي حاجة في الرينال — أو ابعتلي سؤال من بنك الأسئلة وأنا أشرحه.</div>'; return; }
  box.innerHTML = S.chat.map(function(m){
    return '<div class="msg '+(m.r==="u"?"me":"bot")+'">'+(m.r==="u"?"":'<div class="who">المدرّس الذكي</div>')+fmt(m.t)+'</div>';
  }).join("");
  box.scrollIntoView({block:"end"});
}
function fmt(t){
  return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>");
}
function quickAsk(t){ const el = $("aiIn"); if(el) el.value = t; sendAI(); }
function clearChat(){ S.chat = []; save(); paintChat(); }
function askAIAbout(tid){
  const t = TOPICS[tid]; if(!t) return;
  const txt = "اشرحلي موضوع «"+t.t+"» باختصار مركّز على اللي بيتسأل في الامتحان.";
  S.chat.push({r:"u", t:txt}); save(); go("ai");
  setTimeout(function(){ runAI(); }, 150);
}
function askAIQuestion(){
  if(!QZ) return;
  const q = BYID[QZ.ids[QZ.i]]; if(!q) return;
  const txt = "سؤال MCQ: "+q.q+"\nالاختيارات: "+q.o.join(" | ")+"\nالإجابة الصح: "+q.o[q.a]+"\nاشرحلي ليه دي الصح وليه الباقي غلط، وأي معلومة إضافية بتتسأل.";
  S.chat.push({r:"u", t:txt}); save(); go("ai");
  setTimeout(function(){ runAI(); }, 150);
}
function sendAI(){
  const el = $("aiIn"); if(!el) return;
  const v = el.value.trim(); if(!v) return;
  if(!aiReady()){ toast("افتح المفتاح الأول"); return; }
  el.value = "";
  S.chat.push({r:"u", t:v}); save(); paintChat(); runAI();
}
async function runAI(){
  if(AI_BUSY) return;
  AI_BUSY = true;
  const box = $("aiMsgs");
  if(box){ const d = document.createElement("div"); d.className="msg bot"; d.id="aiThink"; d.innerHTML='<div class="who">المدرّس الذكي</div><span class="dots"></span>'; box.appendChild(d); box.scrollIntoView({block:"end"}); }
  try{
    const answer = await callGemini();
    S.chat.push({r:"a", t:answer}); save();
  }catch(err){
    S.chat.push({r:"a", t:ic("close","sm")+" "+err.message}); save();
  }
  AI_BUSY = false;
  const th = $("aiThink"); if(th) th.remove();
  paintChat();
}
async function callGemini(){
  const models = [S.aiModel || "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash"];
  const seen = {};
  const hist = S.chat.slice(-12);
  const contents = hist.map(function(m){ return {role: m.r==="u"?"user":"model", parts:[{text:m.t}]}; });
  let lastErr = "مشكلة في الاتصال";
  for(const m of models){
    if(seen[m]) continue; seen[m] = 1;
    let r;
    try{
      r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+m+":generateContent", {
        method:"POST",
        headers:{"Content-Type":"application/json","x-goog-api-key":S.aiKey.trim()},
        body: JSON.stringify({systemInstruction:{parts:[{text:SYS_BASE}]}, contents:contents, generationConfig:{temperature:0.4, maxOutputTokens:1400}})
      });
    }catch(e){ throw new Error("مفيش اتصال بالإنترنت أو المتصفح منع الطلب."); }
    if(r.ok){
      const j = await r.json();
      const c = j.candidates && j.candidates[0];
      const txt = c && c.content && c.content.parts ? c.content.parts.map(function(p){return p.text||"";}).join("") : "";
      if(txt) return txt;
      throw new Error("الرد فاضي — جرّب تعيد السؤال.");
    }
    if(r.status === 404){ lastErr = "الموديل غير متاح"; continue; }
    if(r.status === 400 || r.status === 403){ throw new Error("المفتاح غير صحيح أو غير مفعّل. اعمل مفتاح جديد من AI Studio."); }
    if(r.status === 429){ throw new Error("خلصت الحصة المجانية مؤقتاً — استنى شوية وجرّب تاني."); }
    lastErr = "خطأ "+r.status;
  }
  throw new Error(lastErr);
}

/* ===================== more / tools / settings ===================== */
function renderMore(){
  const m = mastery();
  const h = [];
  h.push('<div class="card"><div class="row">');
  h.push('<img class="more-logo" src="mark_forest.webp" alt="Mind Palace" width="56" height="40">');
  h.push('<div class="grow"><div style="font-weight:800">تقدمك</div><div class="mut2" style="font-size:12px">محفوظ على هذا الجهاز</div></div></div>');
  h.push('</div>');

  h.push('<div class="sechead"><h3>الانتقال السريع</h3></div>');
  h.push('<div class="navgrid">');
  var _tiles = [['dash','لوحة التقدّم','chart'],['mid','امتحانات الميد','target'],['modules','الموديولات','book'],['cards','الكروت','cards'],['subjects','المواد','anatomy']];
  _tiles.forEach(function(x){
    h.push('<button class="navtile" onclick="go(\''+x[0]+'\')"><span class="nticon">'+ic(x[2])+'</span><span class="ntlabel">'+x[1]+'</span></button>');
  });
  h.push('</div>');

  const got = ACH.filter(function(a){ return S.ach[a.id]; }).length;
  h.push('<div class="sechead"><h3>الإنجازات</h3><span class="mut2 ltr" dir="ltr" style="font-size:12px">'+got+' / '+ACH.length+'</span></div>');
  h.push('<div class="grid2">');
  ACH.forEach(function(a){
    const on = !!S.ach[a.id];
    h.push('<div class="card tight" style="'+(on?'':'background-color:var(--panel2);color:var(--mut)')+'"><div class="row" style="gap:8px"><div style="width:30px;height:30px;border-radius:2px;display:grid;place-items:center;background:'+(on?'#EAF3F0':'var(--panel2)')+';border:1px solid var(--line2);flex:0 0 auto">'+ic('trophy','sm')+'</div><div class="grow"><div style="font-weight:700;font-size:12.5px">'+esc(a.name)+'</div><div class="mut2" style="font-size:10.5px;line-height:1.35">'+esc(a.desc)+'</div></div></div></div>');
  });
  h.push('</div>');
  h.push('<div class="sechead"><h3>أدوات</h3></div>');
  h.push('<div class="grid2">');
  h.push('<button class="btn" onclick="go(\'reader\')">'+ic("book")+' المكتبة</button>');
  if(FEATURES.calc) h.push('<button class="btn" onclick="openCalc()">'+ic("calc")+' حاسبات كلوية</button>');
  h.push('<button class="btn" onclick="openPomodoro()">'+ic("timer")+' بومودورو</button>');
  h.push('<button class="btn" onclick="showResults()">'+ic("chart")+' نتائجي</button>');
  h.push('<button class="btn" onclick="showStats()">'+ic("target")+' تقدّمي</button>');
  h.push('<button class="btn" onclick="renderAnalytics()">'+ic("chart")+' تحليلات</button>');
  h.push('</div>');

  h.push('<div class="sechead"><h3>الإعدادات</h3></div>');
  h.push('<div class="card tight">');
  h.push('<div class="row" style="justify-content:space-between"><div>الصوت</div><button class="btn sm" onclick="toggleSound()">'+(S.sound?ic('sound','sm')+' مفعّل':ic('mute','sm')+' مقفول')+'</button></div>');
  var _ct=(typeof currentTheme==='function')?currentTheme():(S.theme==="glassdark"?"glassdark":"paper");
  var _tl=(typeof THEME_LABEL!=='undefined'&&THEME_LABEL[_ct])?THEME_LABEL[_ct]:"ورق الغابة";
  var _ti=(_ct==="glassdark")?ic('moon','sm'):(_ct==="fire"?'<span class="ic-svg">\u2737</span>':(_ct==="coffee"?'<span class="ic-svg">\u2615</span>':ic('sun','sm')));
  h.push('<div class="row mt" style="justify-content:space-between"><div>الثيم</div><button class="btn sm" onclick="cycleTheme();renderMore()">'+_ti+' '+_tl+'</button></div>');
  var _md = themeMode();
  if(MODES_LIVE) h.push('<div class="row mt" style="justify-content:space-between"><div>الوضع</div>'
    + '<button class="btn sm" onclick="toggleMode();renderMore()" aria-label="بدّل بين الفاتح والغامق">'
    + (_md === 'dark' ? ic('moon','sm') + ' غامق' : ic('sun','sm') + ' فاتح') + ' · بدّل</button></div>');
  h.push('<div class="hr"></div><div class="row" style="justify-content:space-between"><div>هدف يومي</div><button class="btn sm" onclick="openGoalEditor()">'+(S.goal||20)+' سؤال · عدّل</button></div>');
  h.push('<div class="row mt" style="justify-content:space-between"><div>الجديد على المنصة</div><button class="btn sm" onclick="openNews()">شوف التحديثات</button></div>');
  h.push('<div class="savedline mt"><span class="dot"></span>'+savedAgo()+'</div>');
  h.push('<div class="hr"></div><div class="row" style="justify-content:space-between"><div>مسح كل التقدّم</div><button class="btn sm danger" onclick="resetAll()">مسح</button></div>');
  h.push('</div>');

  h.push(bkPanel());

  h.push('<div class="sechead"><h3>عن المنصة</h3></div>');
  h.push('<div class="card tight"><div style="font-size:13.5px;line-height:1.8">منصة مذاكرة لموديول الرينال: '+TOPICLIST.length+' ملف ملخص، '+ALLQ.length+' سؤال بشرح، '+CARDS.length+' فلاش كارد. شغالة على أي متصفح بدون تسجيل إجباري.</div>');
  h.push('<div class="disc mt">المحتوى تعليمي لطلبة الطب، وليس بديلاً عن المراجع الرسمية أو استشارة طبية. الحقوق محفوظة لأصحاب المصادر الأصلية.</div>');
  h.push('<div class="sig">Abqareeno · v'+CFG.version+'</div></div>');
  $("view-more").innerHTML = h.join("");
  if(!S.user) setTimeout(initGoogleButton, 60);
}
function toggleSound(){ S.muted = !S.muted; save(); renderMore(); toast(S.muted?"الصوت مقفول":"الصوت مفتوح"); }
function toggleTheme(){ S.theme = S.theme==="dark"?"light":"dark"; save(); applyTheme(); renderMore(); }
function resetAll(){
  openModal('<h3 style="font-size:16px">مسح كل التقدّم؟</h3><p class="mut" style="font-size:13.5px">هيتمسح كل الأسئلة المحلولة والكاردز والإحصاءات على الجهاز ده. لا يمكن التراجع.</p><div class="row mt"><button class="btn grow" onclick="closeModal()">إلغاء</button><button class="btn danger grow" onclick="doReset()">امسح</button></div>');
}
function doReset(){
  S = Object.assign({}, DEF, {user:S.user, aiKey:S.aiKey, theme:S.theme, sound:S.sound});
  save(); closeModal(); paintChips(); go("home"); toast("اتمسح");
}
function showResults(){
  const h = ['<div class="backrow"><button class="iconbtn" onclick="back()">→</button><div style="font-weight:800">نتائجي</div></div>'];
  if(!S.history.length) h.push('<div class="card center mut">لسه محلتش أي جلسة.</div>');
  S.history.forEach(function(r){
    h.push('<div class="card tight"><div class="row"><div class="grow"><div style="font-weight:700;font-size:14px">'+esc(r.title)+'</div><div class="mut2" style="font-size:11.5px">'+new Date(r.t).toLocaleDateString("ar-EG")+' · '+(r.mode==="exam"?"امتحان":"تدريب")+'</div></div><div style="font-weight:800;color:'+(r.ok/r.total>=0.7?"#34D399":"#FB7185")+'">'+r.ok+'/'+r.total+'</div></div></div>');
  });
  STACK.push({v:"more"}); CURRENT = "more";
  $("view-more").innerHTML = h.join(""); window.scrollTo(0,0);
}
function showStats(){
  const h = ['<div class="backrow"><button class="iconbtn" onclick="back()">→</button><div style="font-weight:800">تقدّمي</div></div>'];
  const m = mastery();
  h.push('<div class="card"><div class="spread"><div><div style="font-weight:800">'+frac(m.seen,m.total)+' سؤال</div><div class="mut2" style="font-size:12px">'+m.pct+'% من البنك</div></div><div class="ring" style="--p:'+m.pct+'"><span>'+m.pct+'%</span></div></div></div>');
  SUBJECTS.forEach(function(s){
    const st = subjStats(s.id);
    h.push('<div class="card tight"><div class="spread mb"><div style="font-weight:700">'+s.icon+' '+s.name+'</div><div class="mut2" style="font-size:12px">'+st.seen+'/'+st.total+' · '+st.acc+'% صح</div></div><div class="bar"><i style="width:'+st.pct+'%;background:'+s.color+'"></i></div></div>');
  });
  h.push('<div class="card tight"><div class="spread"><div style="font-weight:700">الأخطاء</div><button class="btn sm" onclick="openMistakes()">راجع</button></div><div class="mut2" style="font-size:12px;margin-top:4px">'+Object.keys(S.wrong).length+' سؤال</div></div>');
  STACK.push({v:"more"}); CURRENT = "more";
  $("view-more").innerHTML = h.join(""); window.scrollTo(0,0);
}

/* ===================== calculators ===================== */
const CALCS = {
  egfr: {n:"eGFR (CKD-EPI 2021)", f:[["age","العمر"],["scr","Creatinine mg/dL"],["sex","الجنس (m/f)"]], run:function(v){
    const age=+v.age, scr=+v.scr, f=(v.sex||"m").toLowerCase().charAt(0)==="f";
    const k = f?0.7:0.9, a = f?-0.241:-0.302;
    const e = 142*Math.pow(Math.min(scr/k,1),a)*Math.pow(Math.max(scr/k,1),-1.200)*Math.pow(0.9938,age)*(f?1.012:1);
    const st = e>=90?"طبيعي / G1":e>=60?"G2 — انخفاض طفيف":e>=45?"G3a":e>=30?"G3b":e>=15?"G4":"G5 — فشل كلوي";
    return [e.toFixed(0)+" mL/min/1.73m²", st];
  }},
  cg: {n:"Creatinine Clearance (Cockcroft-Gault)", f:[["age","العمر"],["wt","الوزن (kg)"],["scr","Creatinine mg/dL"],["sex","الجنس (m/f)"]], run:function(v){
    const f=(v.sex||"m").toLowerCase().charAt(0)==="f";
    const c = ((140-(+v.age))*(+v.wt)*(f?0.85:1))/(72*(+v.scr));
    return [c.toFixed(0)+" mL/min", c<30?"جرعة الأدوية تُعدّل":c<60?"قصور متوسط":"داخل المدى"];
  }},
  fena: {n:"FENa", f:[["sna","Na في الدم (mEq/L)"],["scr","Creatinine في الدم (mg/dL)"],["una","Na في البول (mEq/L)"],["ucr","Creatinine في البول (mg/dL)"]], run:function(v){
    const r = ((+v.una)*(+v.scr))/((+v.sna)*(+v.ucr))*100;
    return [r.toFixed(2)+" %", r<1?"قبل الكلوي (pre-renal)":r>2?"كلوي داخلي (ATN)":"منطقة رمادية"];
  }},
  ag: {n:"Anion Gap + Delta", f:[["na","Na"],["cl","Cl"],["hco3","HCO3"],["alb","Albumin (اختياري)"]], run:function(v){
    let ag = (+v.na)-(+v.cl)-(+v.hco3);
    if(v.alb) ag = ag + 2.5*(4-(+v.alb));
    const d = ((ag-12)/(24-(+v.hco3))).toFixed(2);
    return [ag.toFixed(1)+" mEq/L", (ag>12?"مرتفع (MUDPILES)":"طبيعي")+" · Delta ratio "+d];
  }},
  osm: {n:"Osmolality المحسوبة", f:[["na","Na"],["glu","Glucose mg/dL"],["bun","BUN mg/dL"]], run:function(v){
    const o = 2*(+v.na)+(+v.glu)/18+(+v.bun)/2.8;
    return [o.toFixed(0)+" mOsm/kg", o>295?"فرط أسمولالية":o<275?"نقص أسمولالية":"طبيعي"];
  }},
  na: {n:"Na المصحّح للجلوكوز", f:[["na","Na المقاس"],["glu","Glucose mg/dL"]], run:function(v){
    const c = (+v.na) + 1.6*((+v.glu)-100)/100;
    return [c.toFixed(1)+" mEq/L", c<135?"نقص صوديوم حقيقي":c>145?"فرط صوديوم":"طبيعي"];
  }},
  fwd: {n:"Free Water Deficit", f:[["na","Na الحالي"],["wt","الوزن (kg)"]], run:function(v){
    const d = 0.6*(+v.wt)*((+v.na)/140 - 1);
    return [d.toFixed(2)+" لتر", "نقص الماء الحر — صحّح ببطء (≤10 mEq/L/24h)"];
  }},
  winters: {n:"Winters (تعويض pCO2)", f:[["hco3","HCO3"]], run:function(v){
    const e = 1.5*(+v.hco3)+8;
    return ["pCO2 متوقع "+(e-2).toFixed(0)+"–"+(e+2).toFixed(0), "لو المقاس أعلى = حماض تنفسي مصاحب؛ أقل = قلاء تنفسي مصاحب"];
  }}
};
let CALCKEY = "egfr";
function openCalc(){
  const h = ['<div class="backrow"><button class="iconbtn" onclick="back()">→</button><div style="font-weight:800">حاسبات كلوية</div></div>'];
  h.push('<div class="chips mb">');
  Object.keys(CALCS).forEach(function(k){ h.push('<span class="chip" style="'+(k===CALCKEY?"border-color:#10B981;color:#A7F3D0":"")+'" onclick="CALCKEY=\''+k+'\';openCalc()">'+CALCS[k].n+'</span>'); });
  h.push('</div>');
  const c = CALCS[CALCKEY];
  h.push('<div class="card"><div style="font-weight:800;margin-bottom:8px">'+c.n+'</div>');
  c.f.forEach(function(f){ h.push('<div class="field"><label>'+f[1]+'</label><input id="cf_'+f[0]+'" inputmode="decimal"></div>'); });
  h.push('<button class="btn primary wide mt" onclick="doCalc()">احسب</button><div id="calcOut"></div></div>');
  STACK.push({v:"more"}); CURRENT = "more";
  $("view-more").innerHTML = h.join(""); window.scrollTo(0,0);
}
function doCalc(){
  const c = CALCS[CALCKEY]; const v = {};
  c.f.forEach(function(f){ v[f[0]] = ($("cf_"+f[0])||{}).value || ""; });
  try{
    const r = c.run(v);
    $("calcOut").innerHTML = '<div class="out"><div class="v">'+esc(r[0])+'</div><div class="d">'+esc(r[1])+'</div></div>';
    beep("ok");
  }catch(e){ toast("كمّل الأرقام الأول"); }
}

/* ===================== pomodoro ===================== */
let POMO = null;
function openPomodoro(){
  const mins = S.pomo || 25;
  openModal('<h3 style="font-size:17px">'+ic("timer")+' بومودورو</h3><p class="mut" style="font-size:13px">'+mins+' دقيقة تركيز، وبعدها راحة 5 دقائق.</p><div class="center" id="pomoT" style="font-size:44px;font-weight:800;font-family:ui-monospace,monospace;margin:12px 0">'+mins+':00</div><div class="row"><button class="btn primary grow" onclick="startPomo()">ابدأ</button><button class="btn grow" onclick="stopPomo()">إيقاف</button></div>');
}
function startPomo(){
  stopPomo();
  const mins = S.pomo || 25;
  let left = mins*60;
  POMO = setInterval(function(){
    left--;
    const el = $("pomoT"); if(el) el.textContent = Math.floor(left/60)+":"+(left%60<10?"0":"")+(left%60);
    if(left <= 0){ stopPomo(); beep("ok"); beep("ok"); toast("خلصت البومودورو — خد راحة ٥ دقايق"); }
  }, 1000);
  toast("يلا بينا");
}
function stopPomo(){ if(POMO){ clearInterval(POMO); POMO = null; } }

/* ===================== accounts (email + password, magic link) ===================== */
let AUTHMODE = "in";
function openAuth(){
  const on = SB.on();
  const u = storedUser();
  const signed = !!(u && u.email);
  const h = ['<h3 style="font-size:17px">'+ic("user")+' Accounts</h3>'];
  if(signed){
    h.push('<div class="card tight mt"><div style="font-weight:700;font-size:14px" dir="ltr">'+esc(u.email)+'</div><div class="mut" style="font-size:12.5px">Progress saves to this account, so it follows you to another device.</div></div>');
    if(SB_TABLES === false) h.push('<div class="disc mt">Signed in, but the progress table is not created in the project yet, so answers are still saved on this device. Run the setup SQL and this line goes away.</div>');
    h.push('<button class="btn wide mt" onclick="signOut()">Sign out</button>');
    h.push('<button class="btn wide mt" onclick="closeModal()">Keep studying</button>');
  } else if(!on){
    h.push('<p class="mut" dir="ltr" style="font-size:13px;text-align:right">Accounts switch on when the Supabase project is connected. Until then the whole platform works as a guest and your progress is saved in this browser.</p>');
    h.push('<div class="card tight mt"><div style="font-weight:700;font-size:13.5px">What is stored now</div><div class="mut" dir="ltr" style="font-size:12.5px;text-align:right">Questions answered, flashcards, written answers, study time and achievements, in this browser only. No server receives anything.</div></div>');
    h.push('<button class="btn primary wide mt" onclick="closeModal()">Continue as guest</button>');
  } else {
    const inMode = AUTHMODE === "in";
    h.push('<div class="seg mt"><button class="'+(inMode?"on":"")+'" onclick="authMode(\'in\')">Sign in</button><button class="'+(inMode?"":"on")+'" onclick="authMode(\'up\')">Create account</button></div>');
    h.push('<div class="mt"><div class="mut2" style="font-size:12px;margin-bottom:4px">Email</div><input type="email" id="auEmail" dir="ltr" autocomplete="email" placeholder="you@example.com"></div>');
    h.push('<div class="mt"><div class="mut2" style="font-size:12px;margin-bottom:4px">Password</div><input type="password" id="auPass" dir="ltr" autocomplete="'+(inMode?"current-password":"new-password")+'" placeholder="at least 6 characters"></div>');
    h.push('<button class="btn primary wide mt" onclick="authSubmit()">'+(inMode?"Sign in":"Create account")+'</button>');
    h.push('<button class="btn wide mt" onclick="authMagic()">Email me a sign-in link</button>');
    h.push('<div class="mut2 ltr" dir="ltr" style="font-size:11.5px;margin-top:8px;text-align:right">No password needed: we email a link that signs you in.</div>');
    if(CFG.googleClientId) h.push('<div id="gbtn" class="center mt"></div>');
    h.push('<button class="btn wide mt" onclick="closeModal()">Continue as guest</button>');
  }
  openModal(h.join(""));
  if(on && !signed && CFG.googleClientId) initGoogleButton();
}
function authMode(m){ AUTHMODE = m; openAuth(); }
async function authSubmit(){
  const e = (($("auEmail")||{}).value || "").trim();
  const p = (($("auPass")||{}).value || "");
  if(e.indexOf("@") < 0){ toast("Enter a valid email"); return; }
  if(p.length < 6){ toast("Password needs at least 6 characters"); return; }
  try{
    if(AUTHMODE === "up"){
      const j = await sbSignUp(e, p);
      if(!j || !j.access_token){ closeModal(); toast("Account created — confirm the email we sent, then sign in"); return; }
      await sbAdopt(j);
    } else {
      await sbSignIn(e, p);
    }
    const tables = await sbProbe();
    closeModal(); paintChips(); go("home");
    toast(tables === false ? "Signed in — progress table missing, saving on this device for now" : "Welcome — progress now follows this account");
  }catch(err){ toast(err && err.message ? err.message : "Sign-in failed"); }
}
async function authMagic(){
  const e = (($("auEmail")||{}).value || "").trim();
  if(e.indexOf("@") < 0){ toast("Type your email first"); return; }
  try{ await sbMagic(e); toast("Link sent — open it on this device"); }
  catch(err){ toast(err && err.message ? err.message : "Could not send the link"); }
}
function initGoogleButton(){
  if(!CFG.googleClientId || location.protocol === "file:") return;
  if(window.google && google.accounts && google.accounts.id){
    const el = $("gbtn"); if(!el) return;
    google.accounts.id.initialize({client_id: CFG.googleClientId, callback: onGoogle});
    google.accounts.id.renderButton(el, {theme:(S.theme==='dark'?'filled_black':'outline'), size:"large", shape:"pill", text:"continue_with"});
    return;
  }
  if(!window._gis){
    window._gis = document.createElement("script");
    window._gis.src = "https://accounts.google.com/gsi/client";
    window._gis.async = true; window._gis.defer = true;
    window._gis.onload = function(){ initGoogleButton(); };
    document.head.appendChild(window._gis);
  }
}
function onGoogle(res){
  try{
    const p = JSON.parse(decodeURIComponent(escape(atob(res.credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")))));
    const user = {sub:p.sub, email:p.email, name:p.name, guest:false, provider:"google"};
    DATASTORE.setUser(user); reloadState(); closeModal(); paintChips(); go("home");
    toast("Welcome, "+((p.given_name)||p.name));
  }catch(e){ toast("Google sign-in failed — try again"); }
}
async function signOut(){
  const s = sbSession();
  if(s && s.access_token){ try{ await sbSignOutCall(s.access_token); }catch(e){} }
  sbSetSession(null);
  DATASTORE.clearUser(); reloadState(); paintChips(); closeModal(); go("home");
  toast("Signed out — this device is back on the guest profile");
}

/* ===================== progress: restore + storage state ===================== */
function mergeState(o){
  /* one merge routine for the whole app: answers keep the higher attempt count,
     mistakes keep the higher miss count and the later pick, the attempt log is
     de-duplicated by (question, moment, answer), and nothing is written twice */
  const merged = STORE.mergeInto(S, o);
  merged.user = S.user;
  merged.theme = S.theme;
  merged.sound = (S.sound !== false);
  S = merged;
  STORE.recomputeStats(S, BANK);
  save(); paintChips();
  try{ if(typeof renderHome === "function") renderHome(); }catch(e){}
  try{ renderMore(); }catch(e){}
  toast("رجّعت تقدّمك");
}
function storageBanner(){
  if(window.__storeOk !== false) return;
  if(document.getElementById("saveWarn")) return;
  const d = document.createElement("div");
  d.id = "saveWarn"; d.className = "savewarn";
  d.innerHTML = "المتصفح ده مش بيسمح بالحفظ هنا، فأي تقدّم هيتكتب هيتكتب في الذاكرة بس ومش هيفضل لما تقفل. افتح الرابط في متصفح عادي، أو نزّل نسخة من تقدّمك قبل ما تقفل.";
  document.body.appendChild(d);
}

/* ===================== state has to match the data on disk ===================== */
function reconcileState(){
  const known = {};
  /* the main bank plus his own five mock models, which live in mid-q.js: a
     question that exists in this build is known even when it is not in ALLQ, so
     its answers and its mistakes are not parked away on the next open */
  if(typeof BYID !== "undefined" && BYID && Object.keys(BYID).length){
    Object.keys(BYID).forEach(function(id){ known[id] = 1; });
  } else {
    ALLQ.forEach(function(q){ known[q.id] = 1; });
  }
  let dropped = 0;
  /* an answer whose question is not in this build is moved aside, not deleted:
     if the question comes back, its history is still there. Analytics counts
     only questions that exist, so a parked answer changes no number. */
  if(!S.parked) S.parked = {};
  ["seenQ","wrong","fav"].forEach(function(k){
    if(!S[k]) return;
    Object.keys(S[k]).forEach(function(id){
      if(!known[id]){ S.parked[id] = S[k][id]; delete S[k][id]; dropped++; }
    });
  });
  /* and a parked answer whose question is back is put back where it belongs */
  Object.keys(S.parked || {}).forEach(function(id){
    if(!known[id]) return;
    if(S.seenQ[id] === undefined) S.seenQ[id] = S.parked[id];
    delete S.parked[id];
  });
  /* the per-subject counters are rebuilt from the answers that still exist,
     so a saved count can never disagree with the bank again */
  STORE.recomputeStats(S, BANK);
  if(S.quiz){
    const ids = S.quiz.ids || [];
    const alive = ids.filter(function(id){ return known[id]; });
    if(!ids.length || alive.length !== ids.length || S.quiz.i >= ids.length) S.quiz = null;
  }
  if(S.lastQ && !known[S.lastQ]) S.lastQ = null;
  if(S.lastTopic && !TOPICS[S.lastTopic]) S.lastTopic = null;
  if(dropped) save();
  return dropped;
}

/* a new deploy gets a new data.js URL; if this page itself came out of the
   browser cache, one reload puts it on the current build */
function checkBuild(){
  try{
    fetch("v.txt?t=" + Date.now(), {cache:"no-store"}).then(function(r){ return r.ok ? r.text() : ""; }).then(function(t){
      t = (t || "").trim();
      if(!t || !window.__BUILD || t === window.__BUILD) return;
      try{ if(sessionStorage.getItem("mp.vretry") === t) return; sessionStorage.setItem("mp.vretry", t); }catch(e){}
      location.replace(location.pathname + "?v=" + encodeURIComponent(t) + (location.hash || ""));
    }).catch(function(){});
  }catch(e){}
}

/* a phone closes the tab without warning: the sitting is written down the moment
   the page is hidden or put away, so the time left is the time he actually had */
document.addEventListener("visibilitychange", function(){ if(document.hidden) saveExam(); });
window.addEventListener("pagehide", function(){ saveExam(); });
window.addEventListener("beforeunload", function(){ saveExam(); });

/* ===================== init ===================== */
function boot(){
  /* nothing is reconciled against a bank that is not here yet: installBank()
     runs reconcileState() and contentFixes() the moment it lands, before any
     screen counts a question. midRenumber reads only the saved state. */
  try{ midRenumber(); }catch(e){ console.warn('mid renumber', e); }
  try{ midRotateMigrate(); }catch(e){ console.warn('mid rotate', e); }
  try{
    const q = new URLSearchParams(location.search);
    const t = q.get("theme");
    if(t === "light" || t === "dark"){ S.theme = t; }
  }catch(e){}
  applyTheme(); paintChips();
  document.querySelectorAll(".navbtn").forEach(function(b){ b.classList.toggle("on", b.dataset.go === "home"); });
  renderHome();
  document.addEventListener("keydown", function(e){ if(e.key === "Enter" && e.target && e.target.id === "aiIn" && !e.shiftKey){ e.preventDefault(); sendAI(); } });
  const hv = (location.hash || "").replace("#","");
  if(hv && VIEWS.indexOf(hv) >= 0){ go(hv, null, false); }
  /* a set or an exam he was in the middle of opens where he stopped: closing the
     app is not the same as giving up on it. An exam whose clock ran out while it
     was closed is submitted the moment it reopens. The sitting is questions, so
     this waits for the bank; a screen he asked for in the meantime wins. */
  whenBank(function(){
    if(hv && VIEWS.indexOf(hv) >= 0){ if(CURRENT === "home") go(hv, null, false); return; }
    if(CURRENT !== "home") return;
    try{
      if(S.quiz && S.quiz.ids && S.quiz.ids.length && restoreQZ()){ go("quiz", null, false); return; }
    }catch(e){}
    try{ renderHome(); }catch(e){}
  });
  window.__booted = true;
  try{
    localStorage.setItem("__mp_probe","1"); localStorage.removeItem("__mp_probe");
    window.__storeOk = true;
  }catch(e){ window.__storeOk = false; }
  storageBanner();
  window.addEventListener("pagehide", function(){ try{ if(typeof QZ !== "undefined" && QZ) saveQZ(); else save(); }catch(e){} });
  document.addEventListener("visibilitychange", function(){ if(document.visibilityState === "hidden"){ try{ if(typeof QZ !== "undefined" && QZ) saveQZ(); }catch(e){} } });
  if(SB.on()){ sbHashSession(); sbRestore().then(function(ok){ if(ok) paintChips(); }).catch(function(){}); }
  try{
    const qq = new URLSearchParams(location.search);
    const bk = qq.get("book"); if(bk) setTimeout(function(){ openBook(bk); }, 250);
  }catch(e){}
  checkBuild();
  /* the question banks: asked for once the first screen has painted, never in
     front of it. A phone on a slow link gives the page its whole bandwidth
     until the home is up, then the bank rides in behind it. */
  try{
    var goBank = function(){ setTimeout(loadBank, 0); };
    if(window.requestIdleCallback) requestIdleCallback(goBank, {timeout:900});
    else setTimeout(goBank, 350);
  }catch(e){}
}
boot();


/* ================= Practical: slides + identify drills =================
   The plates and pin drills live in slides.js (1.2 MB) so the first screen does
   not download them. Everything below asks for them first and carries on. */
var __slidesLoading = false, __slidesWaiters = [];
function slidesReady(){ return typeof SLIDES !== "undefined"; }
function loadSlides(cb){
  if(slidesReady()){ if(cb) cb(); return; }
  if(cb) __slidesWaiters.push(cb);
  if(__slidesLoading) return;
  __slidesLoading = true;
  var s = document.createElement("script");
  s.src = "slides.js?v=" + (window.__BUILD || "1");
  s.onload = function(){ __slidesLoading = false; var w = __slidesWaiters.splice(0); w.forEach(function(f){ try{ f(); }catch(e){} }); };
  s.onerror = function(){ __slidesLoading = false; };
  document.head.appendChild(s);
}

function slideCard(sl){
  return '<div class="card tight" style="margin-bottom:10px"><img src="'+sl.img+'" alt="slide" style="width:100%;height:auto;display:block;border:1px solid var(--line2);border-radius:2px" onclick="openSlide(\''+sl.s+'-'+sl.p+'\')">'
    + '<div class="mut2 ltr" dir="ltr" style="font-size:11.5px;margin-top:6px;text-align:left">'+esc(sl.t)+'</div></div>';
}
function renderPractical(){ if(!slidesReady()){ loadSlides(renderPractical); return; } pracHome(); }
function findSlide(key){
  const parts = String(key).split("-"), sub = parts[0], num = parseInt(parts[1],10);
  const arr = sub === "anat" ? SLIDES_ANAT : SLIDES;
  return arr.filter(function(x){ return x.p === num; })[0];
}
function openSlide(key){
  if(!slidesReady()){ loadSlides(function(){ openSlide(key); }); return; }
  const sl = findSlide(key); if(!sl) return;
  openModal('<div class="spread mb"><div style="font-weight:700">'+esc(sl.t)+'</div><button class="iconbtn" onclick="closeModal()">'+ic('close','sm')+'</button></div><img src="'+sl.img+'" style="width:100%;height:auto;border:1px solid var(--line2)">');
}
function openDrill(id){
  if(!slidesReady()){ loadSlides(function(){ openDrill(id); }); return; }
  const d = DRILLS.filter(function(x){ return x.id === id; })[0]; if(!d) return;
  openModal('<div class="spread mb"><div style="font-weight:700">'+esc(d.t)+' · '+d.pins+' دبوس</div><button class="iconbtn" onclick="closeModal()">'+ic('close','sm')+'</button></div>'
    + '<div class="mut2" style="font-size:12px;margin-bottom:8px">سمّي كل دبوس بصوت عالي، وبعدين اكشف.</div>'
    + '<img id="drillImg" src="'+d.q+'" style="width:100%;height:auto;border:1px solid var(--line2)">'
    + '<button class="btn primary wide mt" id="drillBtn" onclick="revealDrill(\''+d.id+'\')">اكشف الإجابات</button>');
}
function revealDrill(id){
  if(!slidesReady()){ loadSlides(function(){ revealDrill(id); }); return; }
  const d = DRILLS.filter(function(x){ return x.id === id; })[0]; if(!d) return;
  $("drillImg").src = d.a;
  const b = $("drillBtn"); if(b){ b.textContent = "رجوع للدبابيس"; b.onclick = function(){ openDrill(id); }; }
}

/* ===================== the shell: navigation and the day =====================
   The complaint was that the platform feels scattered: four tabs, twelve screens
   and half of them buried under "المزيد". So the shell is built around the four
   things he actually does, and the navigation moves off the bottom of the screen
   to the top, which frees the thumb zone for one action per area.

   Nothing here touches a palette: every colour is a theme token, so it reads in
   paper, fire, coffee and glassdark without a single hard-coded value.
   ========================================================================== */
var SHELL = (function(){
  var AREAS = [
    {id:"home",     t:"اليوم",   ic:"today"},
    {id:"subjects", t:"ذاكر",    ic:"book"},
    {id:"quiz",     t:"حلّ",     ic:"target"},
    {id:"dash",     t:"تقدّم",   ic:"chart"}
  ];
  /* which tab owns a screen: everything hangs off one of the four */
  var OWNER = {
    home:"home", dash:"dash", mistakes:"dash", past:"dash",
    subjects:"subjects", modules:"subjects", reader:"subjects", cards:"subjects",
    quiz:"quiz", more:"home"
  };
  function areaOf(view){ return OWNER[view] || "home"; }

  function navHtml(view){
    var on = areaOf(view);
    var h = ['<div class="tnav-in">',
      '<div class="tnav-brand"><img src="mark_forest.webp" alt=""><span><b>Mind Palace</b><small>RENAL MODULE</small></span></div>'];
    AREAS.forEach(function(a){
      h.push('<button class="tnav-b'+(a.id === on ? " on" : "")+'" data-area="'+a.id+'" onclick="SHELL.goArea(\''+a.id+'\')">'
        + '<span class="tnav-i">'+ic(a.ic,"sm")+'</span><span class="tnav-t">'+a.t+'</span></button>');
    });
    /* the fifth cell: the theme he is in, and a tap moves to the next one */
    var _ct = (typeof currentTheme === "function") ? currentTheme() : "paper";
    var _gl = _ct === "fire" ? "\u2737" : (_ct === "glassdark" ? "\u25D2" : (_ct === "coffee" ? "\u2615" : "\u25D0"));
    var _tl = (typeof THEME_LABEL !== "undefined" && THEME_LABEL[_ct]) ? THEME_LABEL[_ct] : "\u0627\u0644\u062b\u064a\u0645";
    h.push('<button class="tnav-b tnav-theme" aria-label="\u0627\u0644\u062b\u064a\u0645" onclick="cycleTheme();SHELL.sync(CURRENT||\'home\')">'
      + '<span class="tnav-i"><span class="tglyph">'+_gl+'</span></span><span class="tnav-t">'+_tl+'</span></button>');
    h.push('</div>');
    return h.join("");
  }

  /* one action per area, in the thumb zone: what he would want to do next there */
  function actionHtml(view){
    /* the day screen carries its own single action in the card, so the bar has
       nothing to add there and stays out of the way */
    if(areaOf(view) === "home") return "";
    var a = areaOf(view), t = "", fn = "", icn = "bolt";
    if(a === "subjects"){
      if(S.cardRun && S.cardRun.ids && S.cardRun.i < S.cardRun.ids.length){ t = "كمّل الكروت"; fn = "resumeCards()"; icn = "cards"; }
      else if(S.lastTopic && TOPICS[S.lastTopic]){ t = "افتح آخر ملف"; fn = "openTopic('"+S.lastTopic+"')"; icn = "book"; }
      else { t = "اختار مادة"; fn = "go('subjects')"; icn = "book"; }
    } else if(a === "quiz"){
      /* inside a session the page already carries its one forward step, and a
         bar offering a fresh set would invite him to throw the session away */
      if(typeof QZ !== "undefined" && QZ && QZ.ids && QZ.ids.length && QZ.i < QZ.ids.length) return "";
      var unseen = ALLQ.filter(function(q){ return !q.sweep && !S.seenQ[q.id]; }).length;
      if(unseen){ t = "ابدأ "+aD(Math.min(20, unseen))+" سؤال جديد"; fn = "startDaily()"; }
      else { t = "امتحان تجريبي"; fn = "startExam()"; icn = "exam"; }
    } else {
      var open = AN.mistakes(S, BYID).filter(function(r){ return r.open; }).length;
      if(open){ t = "راجع "+open+" خطأ"; fn = "openMistakes()"; icn = "repeat"; }
      else if(CURRENT === "dash") return "";
      else { t = "افتح لوحة التقدّم"; fn = "go('dash')"; icn = "chart"; }
    }
    return '<button class="actbar-b" onclick="'+fn+'"><span class="ab-i">'+ic(icn,"sm")+'</span><span>'+t+'</span></button>';
  }

  function sync(view){
    var nav = document.getElementById("topnav");
    if(nav){ nav.innerHTML = navHtml(view); if(typeof applyTheme === "function") applyTheme(currentTheme()); }
    var bar = document.getElementById("actbar");
    if(bar) bar.innerHTML = actionHtml(view);
  }

  function goArea(id){
    if(id === "subjects" && CURRENT === "subjects"){ STACK.length = 0; }
    go(id);
  }

  /* ---------- the day ----------
     Built on the dashboard he liked: his numbers on arrival, then the plan for
     today, then what he was in the middle of, then what is weak, then the way
     in to everything else. Phone first: every block stacks, and the four
     numbers share one row because they are the reason he opens the app. */
  function greet(){
    var hh = new Date().getHours();
    if(hh < 12) return "صباح الخير";
    if(hh < 17) return "طاب يومك";
    return "مساء الخير";
  }
  function weekSeries(){
    var out = [], now = new Date();
    for(var i = 6; i >= 0; i--){
      var d = new Date(now.getTime() - i*86400000);
      var k = d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
      out.push({k:k, n:(S.days && S.days[k]) || 0, l:["أحد","اثن","ثلا","أرب","خمي","جمع","سبت"][d.getDay()]});
    }
    return out;
  }
  /* ---------- numbers and plurals ----------
     Arabic-Indic figures inside Arabic sentences, and the plural the number
     actually takes: 3-10 takes the plural, 11 and up the singular. */
  function ar(n){ return String(n==null?"":n).replace(/[0-9]/g, function(d){ return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function pct(n){ return ar(Math.round(n))+"%"; }
  function pl(n, one, two, few, many){
    n = Math.abs(Math.round(n));
    if(n === 1) return one;
    if(n === 2) return two;
    if(n >= 3 && n <= 10) return ar(n)+" "+few;
    return ar(n)+" "+many;
  }
  /* ---------- the week ----------
     A line with a labelled range (zero to the busiest day), the days under it in
     the order they are read here, and one head on today. The plot is mirrored
     because the day labels run right to left. */
  function weekChart(series){
    var max = Math.max.apply(null, series.map(function(x){ return x.n; }).concat([1]));
    function yy(n){ return 98 - (n / max) * 96; }
    function xx(i){ return 100 - ((i + 0.5) / series.length) * 100; }
    var pts = series.map(function(s, i){ return xx(i).toFixed(2)+","+yy(s.n).toFixed(2); });
    var firstX = pts[0].split(",")[0], lastX = pts[pts.length-1].split(",")[0];
    var area = "M"+firstX+",100 L"+pts.join(" L")+" L"+lastX+",100 Z";
    var last = series.length - 1;
    return '<div class="plot">'
      + '<div class="yax" aria-hidden="true"><span>'+ar(max)+'</span><span>٠</span></div>'
      + '<div class="area">'
      +   '<svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="أسئلة كل يوم في آخر ٧ أيام، أعلى يوم '+ar(max)+'">'
      +     '<line x1="0" y1="2" x2="100" y2="2" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".16"/>'
      +     '<line x1="0" y1="99.5" x2="100" y2="99.5" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".3"/>'
      +     '<polyline points="'+pts.join(" ")+'" fill="none" stroke="var(--teal)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>'
      +   '</svg>'
      +   '<span class="head" style="left:'+xx(last).toFixed(2)+'%;top:'+yy(series[last].n).toFixed(2)+'%"></span>'
      + '</div></div>';
  }
  function stemShort(q, n){
    q = String(q||"").replace(/\s+/g," ").trim();
    if(q.length <= n) return q;
    var cut = q.slice(0, n), sp = cut.lastIndexOf(" ");
    return (sp > n*0.6 ? cut.slice(0, sp) : cut).replace(/[\s:;,.-]+$/,"") + "…";
  }
  function weakList(n){
    var rows = AN.topics(S, ALLQ, TOPICS).filter(function(t){ return t.uniq >= 2; });
    rows.sort(function(a,b){ return (a.latestAcc - b.latestAcc) || (b.uniq - a.uniq); });
    return rows.slice(0, n || 3).map(function(t){
      var nm = topicLabel(t.id, t.name);
      if(nm.indexOf(" · ") > 0){ nm = nm.replace(" · ", " (") + ")"; }
      return {id:t.id, name:nm, acc:t.latestAcc, seen:t.uniq};
    });
  }
  function recentActivity(n){
    var a = (S.attempts || []).slice(-40).reverse();
    var out = [], seen = {};
    a.forEach(function(x){
      if(out.length >= n) return;
      if(!x || !x.q || seen[x.q]) return;
      seen[x.q] = 1;
      var q = BYID[x.q]; if(!q) return;
      out.push({q:q, ok:!!x.ok, t:x.t || 0});
    });
    return out;
  }
  function ago(t){
    if(!t) return "";
    var m = Math.round((Date.now() - t) / 60000);
    if(m < 1) return "الآن";
    if(m < 60) return m + " د";
    var h = Math.round(m / 60);
    if(h < 24) return h + " س";
    return Math.round(h / 24) + " ي";
  }
  function home(){
    /* the skeleton in index.html is the home until the bank can be counted */
    if(!bankSettled()) return;
    var today = (S.days && S.days[todayKey()]) || 0;
    var goal = S.goal || 20;
    var m = mastery();
    var an = AN.overall(S, ALLQ);
    var unseen = ALLQ.filter(function(q){ return !q.sweep && !S.seenQ[q.id]; }).length;
    var open = AN.mistakes(S, BYID).filter(function(r){ return r.open; }).length;
    var buckets = cardBuckets();
    var weak = weakList(3);
    var name = (S.user && S.user.name) ? String(S.user.name).split(" ")[0] : "";
    var lastTopic = S.lastTopic && TOPICS[S.lastTopic] ? TOPICS[S.lastTopic] : null;
    var series = weekSeries();
    var weekN = series.reduce(function(a,b){ return a + b.n; }, 0);
    var h = [];

    /* ---- the app's own head: the arch and the wordmark, above the day ---- */
    h.push('<div class="brandhead"><img class="logo logomark" src="mark_forest.webp" alt="" width="166" height="110" decoding="async">'
      + '<div class="bh"><div class="bh-n">Mind Palace</div><div class="bh-s">Renal Module</div></div></div>');

    /* ---- the greeting: the hero carries the theme, and the day's ring ----
       sits on it, so the first thing he sees is how much of today is done. ---- */
    var dayPct = Math.min(100, Math.round(today / Math.max(1, goal) * 100));
    h.push('<div class="dhead"><div class="dh-top"><div class="dh-txt"><h1 class="dh-t">'+greet()+(name ? " يا "+esc(name) : "")+'</h1>');
    h.push('<p class="dh-s">كل صفحة بتقراها بتقربك.</p></div>');
    h.push('<div class="dh-ring" role="button" tabindex="0" onclick="openGoalEditor()" aria-label="'+ar(today)+' من '+ar(goal)+' سؤال النهاردة، اضغط تعدّل الهدف">'
      + '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="rg" cx="24" cy="24" r="20"></circle>'
      + '<circle class="rf" cx="24" cy="24" r="20" style="stroke-dasharray:'+(dayPct*1.2566).toFixed(1)+' 125.66"></circle></svg>'
      + '<span class="dh-rn">'+ar(today)+'<i>/'+ar(goal)+'</i></span>'
      + '<span class="dh-rl">النهاردة</span></div></div>'
      + '<div class="dh-glass">'
      + '<button class="g" style="background:none;border:0;padding:0;font:inherit;color:inherit;text-align:center;cursor:pointer" onclick="openGoalEditor()" aria-label="عدّل الهدف اليومي"><b>'+pairL(aZ(today),ar(goal))+'</b><span>هدف النهاردة</span></button>'
      + '<div class="g"><b>'+(buckets.due?ar(buckets.due):"—")+'</b><span>كروت مستحقة</span></div>'
      + '<div class="g"><b>'+(open?ar(open):"—")+'</b><span>أخطاء مفتوحة</span></div>'
      + '</div></div>');

    /* ---- the way in to everything else: one row, no boxes ---- */
    h.push('<div class="sec dq"><div class="grid">');
    h.push('<button onclick="go(\'subjects\')"><span class="i">'+ic("book","sm")+'</span><span class="l">ذاكر</span></button>');
    h.push('<button onclick="go(\'quiz\')"><span class="i">'+ic("target","sm")+'</span><span class="l">حلّ</span></button>');
    h.push('<button onclick="go(\'cards\')"><span class="i">'+ic("cards","sm")+'</span><span class="l">كروت</span></button>');
    h.push('<button onclick="openMistakes()"><span class="i">'+ic("flag","sm")+'</span><span class="l">أخطائي</span></button>');
    h.push('<button onclick="go(\'more\')"><span class="i">'+ic("more","sm")+'</span><span class="l">\u0627\u0644\u0645\u0632\u064a\u062f</span></button>');
    h.push('</div></div>');

    /* ---- his numbers, one ruled strip ---- */
    h.push('<div class="dnum">');
    h.push('<div class="dn dn-lead"><span class="dn-i">'+ic("chart","sm")+'</span><b class="ltr" dir="ltr">'+pairL(an.uniq ? ar(an.uniq) : "—",ar(an.total))+'</b>'
      + '<span class="l">غطيت <bdi dir="ltr">'+(an.coverage ? pct(an.coverage) : "—%")+'</bdi></span>'
      + '</div>');
    h.push('<div class="dn"><span class="dn-i">'+ic("today","sm")+'</span><b>'+(S.streak ? ar(S.streak) : "—")+'</b><span>يوم متواصل</span></div>');
    h.push('<div class="dn"><span class="dn-i">'+ic("bolt","sm")+'</span><b>'+(S.xp ? ar(S.xp) : "—")+'</b><span>XP</span></div>');
    h.push('<div class="dn"><span class="dn-i">'+ic("target","sm")+'</span><b><bdi dir="ltr">'+(an.attemptAcc ? pct(an.attemptAcc) : "—%")+'</bdi></b><span>الدقة</span></div>');
    h.push('</div>');

    /* ---- today's plan: the one bold thing on the screen is today's figure ---- */
    var plan = [
      {t:"كروت مستحقة", s:(buckets.due ? pl(buckets.due,"كارت واحد","كارتين","كروت","كارت")+" مستحق النهاردة" : "مفيش كروت مستحقة النهاردة"), done:!buckets.due, fn:"go('cards')"},
      {t:"هدف المذاكرة", s:ar(today)+" من "+ar(goal)+" سؤال النهاردة", done:today >= goal, now:today < goal, bar:Math.min(100, Math.round(today/goal*100)), fn:"startDaily()"},
      {t:"نقاط ضعفك", s:(weak.length ? pl(weak.length,"موضوع واحد","موضوعين","مواضيع","موضوع")+" محتاجة مراجعة" : "مفيش نقطة ضعف واضحة"), done:!weak.length, fn:(weak.length ? "drillWeak('"+weak[0].id+"')" : "go('dash')")},
      {t:"أخطاء مفتوحة", s:(open ? pl(open,"سؤال واحد","سؤالين","أسئلة","سؤال") : "مفيش أخطاء مفتوحة"), done:!open, fn:"openMistakes()"}
    ];
    var current = -1;
    plan.forEach(function(p, i){ if(p.now && current < 0) current = i; });
    if(current < 0) plan.forEach(function(p, i){ if(!p.done && current < 0) current = i; });
    h.push('<div class="sec dplan"><div class="sec-h"><h2>خطة النهاردة</h2></div>');
    plan.forEach(function(p, i){
      var state = p.done ? "done" : (i === current ? "now" : "next");
      h.push('<button class="row '+state+'" onclick="'+p.fn+'">'
        + '<span class="dot" aria-hidden="true"></span>'
        + '<span class="txt"><span class="t">'+p.t+'</span><span class="s">'+p.s+'</span>'+(p.bar ? '<span class="pbar" style="--f:'+p.bar+'%" role="img" aria-label="'+pct(p.bar)+' من هدف النهاردة"></span>' : '')+'</span>'
        + '</button>');
    });
    h.push('</div>');

    /* ---- what he was in the middle of: the one card, holding the one action ---- */
    var rt = "", rs = "", rf = "", rp = 0;
    if(S.lastQ && BYID[S.lastQ]){
      rt = "آخر سؤال وقفت عنده"; rs = (TOPICS[(BYID[S.lastQ]||{}).t]||{}).t || ""; rf = "resumeQuestion()";
      rp = Math.min(100, Math.round(today/goal*100));
    } else if(lastTopic){
      rt = esc(lastTopic.t); rs = "آخر ملف فتحته"; rf = "openTopic('"+lastTopic.id+"')";
      rp = Math.min(100, Math.round(today/goal*100));
    } else if(S.cardRun && S.cardRun.ids && S.cardRun.i < S.cardRun.ids.length){
      rt = "كروت وقفت في نصها"; rs = (S.cardRun.title||"") + " — كارد " + ar(S.cardRun.i+1) + " من " + ar(S.cardRun.ids.length); rf = "resumeCards()";
      rp = Math.round(S.cardRun.i / S.cardRun.ids.length * 100);
    }
    if(rf){
      h.push('<div class="dcont"><div class="k">كمّل من حيث وقفت</div>');
      h.push('<div class="t ltr" dir="ltr" style="text-align:start">'+rs+'</div>');
      h.push('<div class="pbar" style="--f:'+rp+'%" role="img" aria-label="'+pct(rp)+' من هدف النهاردة"></div>');
      h.push('<button class="go" onclick="'+rf+'"><span class="go-i">'+ic("continue","sm")+'</span>كمّل السؤال</button></div>');
    }

    /* ---- the week: a line with a stated range and a head on today ---- */
    h.push('<div class="sec dperf"><div class="sec-h"><h2>أداءك</h2><span class="meta">'+pl(weekN,"سؤال","سؤالين","أسئلة","سؤال")+' في ٧ أيام</span></div>');
    h.push(weekChart(series));
    h.push('<div class="days">'+series.map(function(x){ return '<span class="'+(x.n?"on":"")+'">'+x.l+'</span>'; }).join("")+'</div></div>');

    /* ---- what is weak: the one full-bleed band ---- */
    if(weak.length){
      h.push('<div class="dweak"><div class="sec-h"><h2>نقاط ضعفك</h2><span class="meta">من إجاباتك</span></div>');
      weak.forEach(function(w){
        h.push('<button class="row" onclick="drillWeak(\''+w.id+'\')">'
          + '<span class="line"><span class="n">'+esc(w.name)+'</span><span class="p"><bdi dir="ltr">'+pct(w.acc)+'</bdi></span></span>'
          + '<span class="pbar" style="--f:'+w.acc+'%"></span></button>');
      });
      h.push('</div>');
    } else {
      h.push('<div class="sec dweak"><div class="sec-h"><h2>نقاط ضعفك</h2></div>'
        + '<div class="empty"><div class="t">لسه مفيش نقطة ضعف واضحة</div>'
        + '<div class="s">أول ما تحل أسئلة كفاية، الموضوعات اللي بتغلط فيها هتظهر هنا.</div>'
        + '<button onclick="startDaily()">ابدأ جلسة</button></div></div>');
    }

    /* ---- what he did last ---- */
    var rec = recentActivity(3);
    h.push('<div class="sec drec"><div class="sec-h"><h2>آخر نشاط</h2></div>');
    if(rec.length){
      rec.forEach(function(r){
        h.push('<div class="row"><span class="m '+(r.ok?"ok":"bad")+'">'+ic(r.ok?"check":"close","sm")+'</span>'
          + '<span class="q">'+esc(stemShort(r.q.q, 96))+'</span><span class="w">'+ago(r.t)+'</span></div>');
      });
    } else {
      h.push('<div class="empty"><div class="t">لسه مفيش نشاط</div><div class="s">أول سؤال تحلّه هيظهر هنا بإجابته.</div>'
        + '<button onclick="startDaily()">ابدأ جلسة</button></div>');
    }
    h.push('</div>');

    h.push('<div class="sig"><span class="sig-m">'+icArch()+'</span><span>Mind Palace</span></div>');
    var box = $("view-home"); if(box) box.innerHTML = h.join("");
  }

  /* search from the top strip: the bank search, in a sheet */
  function search(){
    openModal('<div class="spread mb"><div style="font-weight:700">ابحث</div><button class="iconbtn" onclick="closeModal()">'+ic("close","sm")+'</button></div>'
      + '<input class="inp" id="shellSearch" placeholder="اكتب كلمة من السؤال أو الشرح" oninput="searchBank(this.value)" autofocus>'
      + '<div id="searchOut" class="mt"></div>');
    setTimeout(function(){ var el = document.getElementById("shellSearch"); if(el) el.focus(); }, 60);
  }

  function install(){
    /* the old bottom bar is replaced by the top rail + the action bar */
    var app = document.querySelector(".app") || document.body;
    var top = document.createElement("div"); top.id = "topnav"; top.className = "tnav";
    /* the bar is five cells and nothing else: the four destinations, then the theme */
    var navin = document.createElement("div"); navin.className = "tnav-in";
    top.appendChild(navin);
    app.insertBefore(top, app.firstChild);
    var bar = document.createElement("div"); bar.id = "actbar"; bar.className = "actbar";
    app.appendChild(bar);
    var old = document.getElementById("nav"); if(old) old.style.display = "none";
    var _renderHome = window.renderHome;
    window.renderHome = function(){ home(); };
    var _go = window.go;
    window.go = function(v, d, p){ _go(v, d, p); sync(v); };
    window.syncBar = function(){ var bar = document.getElementById("actbar"); if(bar) bar.innerHTML = actionHtml(CURRENT || "home"); };
    sync(CURRENT || "home");
    /* the day screen is the app: paint it now, not the old hero the boot render
       left in place, which is what a first visit used to land on */
    if((CURRENT || "home") === "home"){ try{ home(); }catch(e){} }
  }
  return {install:install, sync:sync, goArea:goArea, home:home, areaOf:areaOf, search:search};
})();
if(document.readyState !== "loading") SHELL.install();
else document.addEventListener("DOMContentLoaded", SHELL.install);
