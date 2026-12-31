/* Mind Palace - Mid Exams: the seven models, 40 items each, drawn from the mid scope.
   The questions live in mid-q.js with no answer; the key is in mid-key.js. */
const MID_EXAMS = [
  {id:"mid1", n:1, name:"Mid exam 1", minutes:45, ready:true, keyed:true, ids:[
    "mx1-01", "mx1-02", "mx1-03", "mx1-04", "mx1-05", "mx1-06", "mx1-07", "mx1-08", "mx1-09", "mx1-10", "mx1-11", "mx1-12", "mx1-13", "mx1-14", "mx1-15", "mx1-16", "mx1-17", "mx1-18", "mx1-19", "mx1-20", "mx1-21", "mx1-22", "mx1-23", "mx1-24", "mx1-25", "mx1-26", "mx1-27", "mx1-28", "mx1-29", "mx1-30", "mx1-31", "mx1-32", "mx1-33", "mx1-34", "mx1-35", "mx1-36", "mx1-37", "mx1-38", "mx1-39", "mx1-40"]},
  {id:"mid2", n:2, name:"Mid exam 2", minutes:45, ready:true, keyed:true, ids:[
    "mx2-01", "mx2-02", "mx2-03", "mx2-04", "mx2-05", "mx2-06", "mx2-07", "mx2-08", "mx2-09", "mx2-10", "mx2-11", "mx2-12", "mx2-13", "mx2-14", "mx2-15", "mx2-16", "mx2-17", "mx2-18", "mx2-19", "mx2-20", "mx2-21", "mx2-22", "mx2-23", "mx2-24", "mx2-25", "mx2-26", "mx2-27", "mx2-28", "mx2-29", "mx2-30", "mx2-31", "mx2-32", "mx2-33", "mx2-34", "mx2-35", "mx2-36", "mx2-37", "mx2-38", "mx2-39", "mx2-40"]},
  {id:"mid3", n:3, name:"Mid exam 3", minutes:45, ready:true, keyed:true, ids:[
    "mx3-01", "mx3-02", "mx3-03", "mx3-04", "mx3-05", "mx3-06", "mx3-07", "mx3-08", "mx3-09", "mx3-10", "mx3-11", "mx3-12", "mx3-13", "mx3-14", "mx3-15", "mx3-16", "mx3-17", "mx3-18", "mx3-19", "mx3-20", "mx3-21", "mx3-22", "mx3-23", "mx3-24", "mx3-25", "mx3-26", "mx3-27", "mx3-28", "mx3-29", "mx3-30", "mx3-31", "mx3-32", "mx3-33", "mx3-34", "mx3-35", "mx3-36", "mx3-37", "mx3-38", "mx3-39", "mx3-40"]},
  {id:"mid4", n:4, name:"Mid exam 4", minutes:45, ready:true, keyed:true, ids:[
    "mx4-01", "mx4-02", "mx4-03", "mx4-04", "mx4-05", "mx4-06", "mx4-07", "mx4-08", "mx4-09", "mx4-10", "mx4-11", "mx4-12", "mx4-13", "mx4-14", "mx4-15", "mx4-16", "mx4-17", "mx4-18", "mx4-19", "mx4-20", "mx4-21", "mx4-22", "mx4-23", "mx4-24", "mx4-25", "mx4-26", "mx4-27", "mx4-28", "mx4-29", "mx4-30", "mx4-31", "mx4-32", "mx4-33", "mx4-34", "mx4-35", "mx4-36", "mx4-37", "mx4-38", "mx4-39", "mx4-40"]},
  {id:"mid5", n:5, name:"Mid exam 5", minutes:45, ready:true, keyed:true, ids:[
    "mx5-01", "mx5-02", "mx5-03", "mx5-04", "mx5-05", "mx5-06", "mx5-07", "mx5-08", "mx5-09", "mx5-10", "mx5-11", "mx5-12", "mx5-13", "mx5-14", "mx5-15", "mx5-16", "mx5-17", "mx5-18", "mx5-19", "mx5-20", "mx5-21", "mx5-22", "mx5-23", "mx5-24", "mx5-25", "mx5-26", "mx5-27", "mx5-28", "mx5-29", "mx5-30", "mx5-31", "mx5-32", "mx5-33", "mx5-34", "mx5-35", "mx5-36", "mx5-37", "mx5-38", "mx5-39", "mx5-40"]},
  {id:"mid6", n:6, name:"Mid exam 6", minutes:45, ready:true, keyed:true, ids:[
    "mx6-01", "mx6-02", "mx6-03", "mx6-04", "mx6-05", "mx6-06", "mx6-07", "mx6-08", "mx6-09", "mx6-10", "mx6-11", "mx6-12", "mx6-13", "mx6-14", "mx6-15", "mx6-16", "mx6-17", "mx6-18", "mx6-19", "mx6-20", "mx6-21", "mx6-22", "mx6-23", "mx6-24", "mx6-25", "mx6-26", "mx6-27", "mx6-28", "mx6-29", "mx6-30", "mx6-31", "mx6-32", "mx6-33", "mx6-34", "mx6-35", "mx6-36", "mx6-37", "mx6-38", "mx6-39", "mx6-40"]},
  {id:"mid7", n:7, name:"Mid exam 7", minutes:45, ready:true, keyed:true, ids:[
    "mx7-01", "mx7-02", "mx7-03", "mx7-04", "mx7-05", "mx7-06", "mx7-07", "mx7-08", "mx7-09", "mx7-10", "mx7-11", "mx7-12", "mx7-13", "mx7-14", "mx7-15", "mx7-16", "mx7-17", "mx7-18", "mx7-19", "mx7-20", "mx7-21", "mx7-22", "mx7-23", "mx7-24", "mx7-25", "mx7-26", "mx7-27", "mx7-28", "mx7-29", "mx7-30", "mx7-31", "mx7-32", "mx7-33", "mx7-34", "mx7-35", "mx7-36", "mx7-37", "mx7-38", "mx7-39", "mx7-40"]},
];

const MID_MIX = {anat:5, histo:5, physio:13, micro:6, pharm:6, patho:5};
