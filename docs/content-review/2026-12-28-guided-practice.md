# Learn preview, December 28, 2026

The starting point is curriculum integration commit `02a46ef`. This preview keeps the seven original subjects and all 8,000 catalog IDs. It preserves the study history keys, the seven special teaching guides in the OSU reader and the published answer shuffling. Deployment is a separate step.

## Coverage

| Collection | Count | What a learner gets |
| --- | ---: | --- |
| Source lessons | 1,400 | The concepts from which the practice activities draw their examples |
| Practice activities | 6,600 | An inherited example, a task chosen from 44 formats and an expandable explanation with a return link to the source |
| Worked lessons | 70 | Eight existing flagship lessons and 62 new lessons across all seven subjects |
| New authored checks | 124 | Two per new lesson, with feedback for each of the 372 answer choices |
| Source matching | 7,775 | An automatically assembled recall question using claims from the catalog |
| Guided labs | 1,543 | A specialized lab sequence, identified by excluding the common template and including the authored guides |
| Related lab links | 4,982 | A link to a different activity from the same source family |
| Focused video coverage | 408 | 62 distinct topic videos, shared with 346 linked activities |
| Workshop | 48 | 36 robotics and 12 AI evaluation cases, separate from the 8,000 records |

Rows overlap. The worked lessons add prerequisites, explanations, worked calculations or decisions, misconceptions, practice and source links. Thirty-one include a second investigation from an earlier guide. The integration branch already contained substantial additional work, including source corrections for 453 Leadership records. Comparing the original subject packs to the captured OSU files shows 1,503 changed teaching sequences and seven further vocabulary updates.

The matching questions check recall of source statements. They do not measure independent mastery. The lab count describes structure. It does not certify the factual quality of every activity. The remaining source lessons still need individual content work. An HTTP check reached 64 of 65 distinct new reference URLs. A Cisco reference returned 403 to the automated check. The VLAN lesson also links to an accessible Juniper reference. A valid video ID or loaded player cannot guarantee streaming in every region or browser.

## Explore in a local preview

- [Worked lessons](../../learn-browse.html?show=guided#discover)
- [Guided labs](../../learn-browse.html?show=labs#discover)
- [Linux processes and exit codes](../../lesson.html?lesson=cloud-linux-processes&view=explain)
- [A shuttle that reverses direction](../../lesson.html?lesson=physics-kinematics&view=lab)
- [Two-link arm and model evaluation workshop](../../learn-workshop.html)

Serve the built runtime over HTTP. Opening lesson HTML from the filesystem can prevent teaching packs from loading. The reader makes the YouTube connection on request. The browser tests intercept the external frame request, check its destination and test closing, pinning and restoring a video. They do not play every third-party video. Personal notes and workshop progress stay in browser storage.

## Reproducible checks

Use the repository's Node and Playwright setup and restore the verified media before testing. Rebuild the lab index after changing a teaching pack.

```sh
node tools/index-guided-labs.cjs
git diff --exit-code -- learning-lab-index.js
npm test
python3 tools/validate_learning_ai_security.py
python3 tools/build_runtime.py --commit HEAD
PORTFOLIO_REQUIRE_MEDIA=1 node --test tests/ambience-contract.test.cjs
PORTFOLIO_RUNTIME_ROOT=. npm run test:browser
node tests/content-browser.test.cjs
node tests/platform-mastery-browser.test.cjs
for engine in chromium webkit
do
  PORTFOLIO_BROWSER_ENGINE="$engine" node tests/guided-practice-browser.test.cjs
  PORTFOLIO_BROWSER_ENGINE="$engine" node tests/workshop-browser.test.cjs
done
```

## OSU compatibility

The December 28 snapshot and repository use different solar loaders and audio implementations. The preview preserves the OSU shell, isolated solar paths, theme, responsive styles and audio. Replacing the entire OSU root from this branch could remove live-only behavior.

`python3 tools/stage_learn_preview.py SNAPSHOT NEW_DIRECTORY` checks a local snapshot of the ten existing Learn entry pages, the two knowledge scripts, the pack index and its 76 subject packs. It refuses a changed baseline, a colliding new path or an existing output directory. The output contains only the 100 Learn files that differ or are new. It runs offline and cannot publish the site. For a complete preview, layer those files onto a local copy with the corresponding OSU assets, including the isolated solar folder. Set `PORTFOLIO_OSU_PREVIEW=1` and `PORTFOLIO_RUNTIME_ROOT` to that preview for the guided browser checks.

The Learn-only overlay excludes both shared files. For the full compatibility check use `--with-layout` when staging and `PORTFOLIO_OSU_LAYOUT=1` when testing. This mode verifies the captured hashes for `site-navigation.js` and `quantum-cube.js` before including them, for a total of 102 files. The changes defer header sizing, guard the homepage canvas until its CSS is ready and avoid requesting syllabus data twice on legacy lab redirects. No changes to the protected games, Geometry, audio tracks, scene engine or their approved hashes are required. A simulated phone is separate from physical iPhone and embedded browser verification.
