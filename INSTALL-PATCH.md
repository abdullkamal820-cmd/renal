# Applying the Forest Edition update

## Recommended: use the complete project archive
1. Make a backup of the existing GitHub repository.
2. Extract the complete `Mind_Palace_Renal_Forest_Edition.zip` archive.
3. Upload the contents of its `renal-main/` folder to the root of the existing `renal` repository, allowing the updated files to replace their old versions.
4. Keep the repository's GitHub Pages source configured to the same branch/folder as before.
5. After deployment, open the site once with `?v=forest-20261229-r2` to bypass stale browser caches.

## Incremental update
The smaller patch archive contains only the changed/new root files:
- `index.html`
- `mind-palace.css`
- `mind-palace.js`
- `reader.html`
- `reader-theme.css`
- `README.md`
- `CHANGELOG.md`
- `INSTALL-PATCH.md`
- `v.txt`

Replace those files in the repository root. Do not replace `data.js` or the `books/` folder for this redesign.

## Progress safety
The update does not clear browser local storage or rewrite the progress schema. As a general precaution, export a progress backup from the platform before deleting browser data or changing devices.
