# Learn preview, December 28, 2026

The starting point is curriculum integration commit `02a46ef`. This preview keeps the seven original subjects and all 8,000 catalog IDs. It preserves the study history keys, the seven special teaching guides in the OSU reader and the published answer shuffling. Deployment is a separate step.

## Coverage

| Collection | Count | What a learner gets |
| --- | ---: | --- |
| Source lessons | 1,400 | The concepts from which the practice activities draw their examples |
| Practice activities | 6,600 | An inherited example, a task chosen from 44 formats and an expandable explanation with a return link to the source |
| Worked lessons | 200 | Eight existing flagship lessons and 192 source lessons with new material |
| Authored checks | 384 | Two per new lesson, with individual feedback for all 1,152 options |
| Source matching | 7,655 | A recall question assembled from claims in the catalog |
| Guided labs | 1,673 | A specialized lab sequence, excluding the shared template |
| Related lab links | 5,785 | A link to a different activity from the same source family |
| Topic videos | 1,572 records | 200 distinct topic videos with viewing prompts and 1,372 related activities |
| Interactive examples | 16 | Adjustable models on 142 records, with 48 ungraded calculation problems |
| Workshop | 48 | 36 robotics and 12 AI evaluation cases, separate from the 8,000 records |

These counts overlap. The second pass added 130 of the 192 source lessons, with 260 checks and 780 answer explanations. Across the 200 worked lessons, there are 30 cloud, 34 advanced computing, 30 software, 17 cybersecurity, 27 leadership, 48 math and 14 physics lessons. The 1,287 activities linked to the 192 new lessons include two applied questions from their source after their own questions. Reusing a question does not increase the authored count.

## What changes for the learner

The Learn introduction lets students change the arrival rate of a queue. The demonstration links to a lab that also varies burst length and processing capacity. The full set of 16 models compares quantities in a shared unit. Each has three calculation problems with new values, a hint after an incorrect answer and an option to plot the solution. Their answer keys are tested against the model, including negative, zero and decimal results.

Practice accepts a written response on all 8,000 records. A student can reveal the reasoning one step at a time and choose a review date one, three or seven days later. Written answers and the calculation exercises do not change quiz scores. Responses are stored per activity in this browser. If persistent storage fails, the reader reports the more limited storage available. There is no account sync.

| Practice format | Records | Origin |
| --- | ---: | --- |
| Worked example | 1,432 | A case with an explanation, an example and a common mistake |
| Guided investigation | 4,881 | A lab in the same topic family with a structured reasoning sequence |
| Reflection | 1,687 | An open prompt, the concept example and a comparison with the source explanation |

## Video coverage

Every worked lesson now pairs a different topic video with a viewing prompt. The eight flagship videos fill the last reader slots without an embedded video ID. The eigenvalues lesson still offers the MIT lecture and transcript. Across 8,000 records, 1,572 use these topic videos and 6,428 use broader introductions labeled “Background viewing.” Those background choices come from 11 videos. They are still candidates for more focused material.

The browser creates a YouTube privacy-enhanced embed only after the learner asks to load it. The checks verify formatted IDs, video metadata and the embed flow. Restrictions by a provider, network or device may still prevent playback.

## Scope and evidence

The worked lessons include objectives, prerequisites, examples, misconceptions, practice and references. Thirty-one include a second investigation from an earlier guide. The integration branch already contained corrections to 453 leadership records. Comparing its original subject packs to the captured OSU files shows 1,503 changed teaching sequences and seven further vocabulary updates.

Source matching checks recall. The presence of a lab describes its structure. Neither establishes mastery. The remaining 1,200 source lessons still need individual work to reach the same standard.

For the first 62 lessons, the HTTP check reached 64 of 65 distinct references. A Cisco URL returned 403 and the VLAN lesson includes a Juniper reference. For the next 130 lessons, 142 of 145 distinct URLs returned HTTP 200. A CISA PDF and two RabbitMQ documentation pages returned 403 to automated requests. Those lessons also include a reachable NIST guide or RabbitMQ tutorial. Every lesson in this batch has at least one reachable reference. An HTTP response does not establish factual accuracy.

## Explore in a local preview

- [Worked lessons](../../learn-browse.html?show=guided#discover)
- [Interactive examples](../../learn-browse.html?show=models#discover)
- [Solve a case](../../learn-browse.html?show=cases#discover)
- [Due for review](../../learn-browse.html?show=due#discover)
- [Queue growth and recovery](../../lesson.html?lesson=leadership-v06-queue-growth-under-overload&view=lab)
- [Eigenvalues, video and transcript](../../lesson.html?lesson=math-eigen&view=video)
- [Cache latency](../../lesson.html?lesson=advanced-cache-latency&view=lab)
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
PORTFOLIO_RUNTIME_ROOT=. npm run test:refinement-browser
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
