# Flawed Flows · Expert evaluation site

Static pages plus two Vercel functions that save answers in Vercel Blob.

## Deploy (about 5 minutes)
1. Install the Vercel CLI: `npm i -g vercel` and log in with `vercel login`.
2. In this folder run `vercel` (accept the defaults), then `vercel --prod`.
3. In the Vercel dashboard open the project → Storage → Create → Blob → connect it to this project (all environments).
4. Run `vercel --prod` again so the functions pick up `BLOB_READ_WRITE_TOKEN`.

Without step 3 the forms still work, but each expert gets a "Download my answers" file instead of an online save.

## Pages
- `/` choose: participant (user evaluation) or team member (expert evaluation)
- `/user.html` participant session: consent and background, 3 tasks in rotated order (auto success, time, misclicks, ease 1–7), SUS, open questions
- `/experts.html` choose expert, then the two prototypes they did not design
- `/scenario.html` scenario and start button
- `/evaluate.html` embedded prototype + Nielsen questionnaire
- `/results.html` expert results (per-heuristic means) and user results (success, time, SEQ, SUS), CSV/JSON download
- `/prototype.html?task=1|2|3` the clickable prototype on its own
