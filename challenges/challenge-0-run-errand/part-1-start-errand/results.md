# Results: challenge 0, part 1

Fill this in after Errand runs. Delete the lines in angle brackets.

## My setup check

Output of `node tools/check.mjs` when everything passes:

```
PASS node-version (Node 26)
PASS env-file
PASS line-endings
FAIL docker-not-running: Docker is not running. Start Docker Desktop, wait until it says it is running, then run this again.
PASS database
PASS migrations (1 applied)
PASS practice-api (answers on /version)
RESULT: 1 check(s) failed. Read the first FAIL line. Its name tells you which check.
```

Note: Docker is not installed on this machine, so Postgres runs on Neon and `practice-api` runs natively via Node.

## The check failing on purpose

Output of `node tools/check.mjs` while `.env` was renamed to `.env.off`. Paste the first two lines:

```
PASS node-version (Node 26)
FAIL env-file-missing: there is no .env file. Run: Copy-Item .env.example .env (macOS and Linux: cp .env.example .env)
```

What I saw: `env-file-missing` came after `FAIL`, and the rest of the line said there is no `.env` file and told me to run `Copy-Item .env.example .env` (`cp .env.example .env` on macOS and Linux).

## My tasks

Output of `curl.exe http://127.0.0.1:3000/tasks`:

```
[{"id":2,"title":"Fugiat temporibus c","done":false,"due":"2026-12-15","dueIn":"today"},{"id":3,"title":"Pay the electricity bill","done":false,"due":"2026-12-31","dueIn":"16 days"},{"id":4,"title":"Pay the electricity bill","done":false,"due":"2026-12-31","dueIn":"16 days"}]
```

## Questions about what I saw

1. Why did the check print more than one `FAIL` line when `.env` was missing? `tools/check.mjs` continues running the remaining checks after the first failure, and because `.env` could not be loaded, `DATABASE_URL` and `PRACTICE_API_URL` were unset, which caused the downstream `database`, `migrations`, and `practice-api` checks to fail as well (in addition to `docker-not-running` without Docker).
2. The form sent `due` as text, but the list shows both `due` and `dueIn`. Why are there two? `due` is the stored fixed calendar date (`YYYY-MM-DD`), whereas `dueIn` is a human-readable relative label (such as `today` or `16 days`) computed on the fly in `src/shapes/task-response.js` (`toTaskResponse`) from `dueAt` and the current time (`now`), so the stored date never goes stale while the display updates every day.
3. Which of Errand's two partners did I never talk to directly? Neither: I never talked directly to either Postgres or the practice model API; my browser and `curl.exe` only ever talk to Errand on port 3000, and Errand talks to both partners on my behalf.
