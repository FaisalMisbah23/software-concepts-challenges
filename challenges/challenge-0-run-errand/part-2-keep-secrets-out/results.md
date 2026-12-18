# Results: challenge 0, part 2

Fill this in after the hook has stopped a commit. Delete the lines in angle brackets.

## Git before and after the ignore line

Output of `git status --short` after you added `.env` to `.gitignore`:

```
 M .gitignore
?? .agents/
?? .archify/
?? skills-lock.json
?? task.json
```

Output of `git check-ignore -v .env`:

```
.gitignore:2:.env	.env
```

## The blocked commit

Output of `git commit -m "add notes"` while `notes.txt` held a made-up key:

```
secret-check: commit stopped.
  notes.txt: looks like it holds a practice API key
Remove the secret from the file, unstage it, and commit again. If the key was real, change the key.
```

## Questions

1. A developer commits `.env` on Monday, then adds it to `.gitignore` on Tuesday. Can someone read the key on Wednesday? Why? Yes. Adding a file to .gitignore does not remove it from Git history or stop Git from tracking a file that was already committed. Anyone who views Monday's commit can still read the key, so the key must be revoked and rotated.
2. Which kind of secret would the hook not find? Any secret that is not in a .env file and does not match the pk_practice_ pattern (24 lowercase letters or digits after pk_practice_), such as a database password or Postgres connection URL, cloud or GitHub API tokens, private keys, or a secret with a different prefix or length.
3. Why does every new clone need `git config core.hooksPath .githooks`? Because Git configuration lives in .git/config, which is local to each clone and is not tracked in the repository. For security, Git does not automatically execute hook scripts downloaded from a remote repository, so each clone must explicitly opt in by setting core.hooksPath to .githooks.
