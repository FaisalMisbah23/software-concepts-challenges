# Results: challenge 1, part 1

Fill this in after the tests pass and you have found the fault. Delete the lines in angle brackets.

## The table after my migration

Output of `docker compose exec db psql -U errand -d errand -c "\d tasks"`:

```
                                Table "public.tasks"
   Column   |           Type           | Collation | Nullable |           Default            
------------+--------------------------+-----------+----------+------------------------------
 id         | integer                  |           | not null | generated always as identity
 owner_id   | integer                  |           | not null | 
 title      | text                     |           | not null | 
 due_at     | timestamp with time zone |           |          | 
 status     | text                     |           | not null | 'open'::text
 created_at | timestamp with time zone |           | not null | now()
 priority   | text                     |           | not null | 'normal'::text
Indexes:
    "tasks_pkey" PRIMARY KEY, btree (id)
Check constraints:
    "tasks_priority_check" CHECK (priority = ANY (ARRAY['low'::text, 'normal'::text, 'high'::text]))
    "tasks_status_check" CHECK (status = ANY (ARRAY['open'::text, 'done'::text]))
Foreign-key constraints:
    "tasks_owner_id_fkey" FOREIGN KEY (owner_id) REFERENCES users(id)
```

Note: Docker and `psql` are not installed on this machine, so this schema output was queried directly from Neon Postgres (`pg_attribute`, `pg_indexes`, and `pg_constraint`) after running `node tools/migrate.mjs`.

## The tests

The summary lines of a passing `node --env-file=.env --test` (the lines that start with `tests`, `pass` and `fail`):

```
ℹ tests 27
ℹ pass 27
ℹ fail 0
```

The message of the test that failed when I added `passwordHash` on purpose:

```
✖ the profile has exactly id and email (141.298ms)
  AssertionError [ERR_ASSERTION]: an internal field reached GET /profile
✖ no internal field name appears in any response (274.4115ms)
  AssertionError [ERR_ASSERTION]: internal field passwordHash reached a response
```

## The fault in drill 1

My guess before I opened any file:

My guess was the DTO layer.

The hints I used (none, 1, 2 or 3):

none to find the solution (used hints 1 and 2 to confirm)

My fault line, in this order: the symptom, my first hypothesis, the evidence, the cause, the minutes:

GET /profile on port 3001 returned passwordHash in the JSON response; my first hypothesis was the DTO layer; comparing drill-1/src/controllers/profile.js (line 9: res.json(user)) with src/controllers/profile.js (line 10: res.json(toUserResponse(user))) showed the raw user object from getProfile() was sent directly without a view model; the cause is that drill-1/src/controllers/profile.js skips toUserResponse(user) and passes user straight to res.json; under 5 minutes.
