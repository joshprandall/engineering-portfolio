# Learn preview, December 28, 2026

The starting point is curriculum integration commit `02a46ef`. This preview keeps the seven original subjects and all 8,000 catalog IDs. It preserves the study history keys, the seven special teaching guides in the OSU reader and the published answer shuffling. The live installation uses a scoped, backed-up overlay.

## Coverage

| Collection | Count | What a learner gets |
| --- | ---: | --- |
| Source lessons | 1,400 | The concepts from which the practice activities draw their examples |
| Practice activities | 6,600 | An inherited example, a task chosen from 44 formats and an expandable explanation with a return link to the source |
| Worked lessons | 200 | Eight existing flagship lessons and 192 source lessons with new material |
| Additional source lessons | 1,200 | Each has its own viewing note and uses one of 419 worked problems |
| Authored checks | 803 | The first 384 checks and 419 new questions have individual feedback for all 2,409 options |
| Source matching | 7,655 | A recall question assembled from claims in the catalog |
| Guided labs | 1,673 | A specialized lab sequence, excluding the shared template |
| Related lab links | 5,785 | A link to a different activity from the same source family |
| Topic videos | 8,000 records | 618 distinct videos selected for 1,400 source lessons and inherited by 6,600 activities |
| Interactive examples | 16 | Adjustable models on 142 records, with 48 ungraded calculation problems |
| Workshop | 48 | 36 robotics and 12 AI evaluation cases, separate from the 8,000 records |

These counts overlap. The second pass added 130 of the 192 source lessons, with 260 checks and 780 answer explanations. Across the 200 worked lessons, there are 30 cloud, 34 advanced computing, 30 software, 17 cybersecurity, 27 leadership, 48 math and 14 physics lessons. The 1,287 activities linked to the 192 new lessons include two applied questions from their source after their own questions. Reusing a question does not increase the authored count.

## What changes for the learner

The Learn introduction lets students change the arrival rate of a queue. The demonstration links to a lab that also varies burst length and processing capacity. The full set of 16 models compares quantities in a shared unit. Each has three calculation problems with new values, a hint after an incorrect answer and an option to plot the solution. Their answer keys are tested against the model, including negative, zero and decimal results.

Practice accepts a written response on all 8,000 records. A student can reveal the reasoning one step at a time and choose a review date one, three or seven days later. Written answers and the calculation exercises do not change quiz scores. Responses are stored per activity in this browser. If persistent storage fails, the reader reports the more limited storage available. There is no account sync.

| Practice format | Records | Origin |
| --- | ---: | --- |
| Worked example | 1,432 | A case with an explanation, an example and a common mistake |
| Guided investigation | 948 | A lab in the same topic family with a structured reasoning sequence |
| Applied problem | 5,620 | A topic-specific problem with a hint, solution and common mistake revealed on request |

## Video coverage

The remaining 1,200 source lessons and 5,228 related activities now have topic videos. No reader assignment defaults to any of the 11 previous background videos. The reader resolves each selection from the source ID before and after the teaching pack loads. Personal video choices still take precedence. The searchable collection shows one card per video after applying the chosen filters, so saved activities and subject filters still work.

| Added coverage | Source lessons | Worked problems |
| --- | ---: | ---: |
| Cloud and systems | 300 | 121 |
| Advanced computing | 292 | 85 |
| Software | 152 | 46 |
| Cybersecurity | 141 | 34 |
| Physics | 114 | 51 |
| Leadership | 112 | 36 |
| Mathematics | 89 | 46 |
| Total | 1,200 | 419 |

Each of the 419 groups pairs a video with a problem, solution, common error and a separate multiple-choice question. One video on NIST cybersecurity profiles also appears in the earlier set of 200. The resulting 618 videos can be found by topic, title or channel. The IPv4 documentation, structured logging, IAM and recursion videos show a chapter cue alongside the player. The embedded videos begin at zero because forced timestamp starts stalled during public playback tests. These four shorter videos run between three and eight minutes. A learner who chooses a personal replacement will no longer see the original chapter cue.

Each source lesson has a distinct focus sentence. For example, a lesson about collecting process information asks what to do when an entry disappears. A related lesson asks why two reads might disagree. The site retains 233 earlier examples for comparison. The 6,428 updated records lead with the new applied question. They keep all 6,283 source matches and 145 other existing primary questions as further practice. Activities still offer their own labs when available. The case filter now opens 2,292 records, including specialized labs and the additional source problems.

The reader creates a YouTube privacy-enhanced embed only when the learner asks. The eigenvalues lesson retains its MIT lecture and transcript. Provider metadata confirms the identity of the selection. Playback can still depend on regional restrictions, network policy, sign-in or later changes by the uploader.

## Scope and evidence

The worked lessons include objectives, prerequisites, examples, misconceptions, practice and references. Thirty-one include a second investigation from an earlier guide. The integration branch already contained corrections to 453 leadership records. Comparing its original subject packs to the captured OSU files shows 1,503 changed teaching sequences and seven further vocabulary updates.

Source matching checks recall. The presence of a lab describes its structure. Neither establishes mastery. The new video notes and shared problems cover the other 1,200 lessons. The count of 200 fully worked lessons remains separate because those include more extensive explanations, prerequisites and tailored study sequences.

For the first 62 lessons, the HTTP check reached 64 of 65 distinct references. A Cisco URL returned 403 and the VLAN lesson includes a Juniper reference. For the next 130 lessons, 142 of 145 distinct URLs returned HTTP 200. A CISA PDF and two RabbitMQ documentation pages returned 403 to automated requests. Those lessons also include a reachable NIST guide or RabbitMQ tutorial. Every lesson in this batch has at least one reachable reference. An HTTP response does not establish factual accuracy.

## Explore in a local preview

- [Search topic videos](../../learn-browse.html?show=video#discover)
- [IPv4 documentation example at 4:37](../../lesson.html?lesson=cloud-v05-documentation-only-ipv4-ranges&view=video)
- [Practice the OpenMP nowait clause](../../lesson.html?lesson=advanced-v07-openmp-nowait-clause&view=practice)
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

To check YouTube metadata separately, run `python3 tools/check_topic_videos.py` or provide specific video IDs as arguments. The script contacts the public oEmbed endpoint once per distinct ID. It reports unavailable responses or title and channel changes alongside affected source lesson IDs. Review a failure before replacing a selection, since a timeout may be transient. The normal test suite uses offline fixtures.

## OSU compatibility

The December 28 snapshot and repository use different solar loaders and audio implementations. The preview preserves the OSU shell, isolated solar paths, theme, responsive styles and audio. Replacing the entire OSU root from this branch could remove live-only behavior.

`python3 tools/stage_learn_preview.py SNAPSHOT NEW_DIRECTORY` checks a local snapshot of the ten existing Learn entry pages, the two knowledge scripts, the pack index and its 76 subject packs. It refuses a changed baseline, a colliding new path or an existing output directory. The output contains only the 100 Learn files that differ or are new. It runs offline and cannot publish the site. For a complete preview, layer those files onto a local copy with the corresponding OSU assets, including the isolated solar folder. Set `PORTFOLIO_OSU_PREVIEW=1` and `PORTFOLIO_RUNTIME_ROOT` to that preview for the guided browser checks.

The Learn-only overlay excludes both shared files. For the full compatibility check use `--with-layout` when staging and `PORTFOLIO_OSU_LAYOUT=1` when testing. This mode verifies the captured hashes for `site-navigation.js` and `quantum-cube.js` before including them, for a total of 102 files. The changes defer header sizing, guard the homepage canvas until its CSS is ready and avoid requesting syllabus data twice on legacy lab redirects. No changes to the protected games, Geometry, audio tracks, scene engine or their approved hashes are required. A simulated phone is separate from physical iPhone and embedded browser verification.
