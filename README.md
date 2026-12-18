# Git Handbook

Git, GitHub and GitLab: the mental model, the state transitions, and how to get
out of trouble.

**Read it here → [sagarchry0777.github.io/git-handbook](https://sagarchry0777.github.io/git-handbook/)**

## At a glance

- **Goal:** the model underneath Git, GitHub and GitLab — the four areas, the object graph and the recovery paths — for developers who use git daily and still get surprised by it.
- **Result:** 7 pages, 7 sims and 9 diagrams, with hashes and command outputs taken from a real repository. CI steps through every sim in a headless browser and parses every diagram.
- **Conclusion:** worth reading over a command reference because it explains what each command does to the four areas, which is what you need when something goes wrong. Limits: it is short, one page per section, and the shell snippets are not re-run in CI.
- **Status:** complete. Every section has its page and no page is a draft.

---

## What this is

Most git material is a command reference, and `git help` is already better at
that. This is the **model underneath** — the four areas, the object graph, and
the recovery paths — because those are what a reference cannot give you.

| Section | Contents |
|---|---|
| **How git actually works** | Blobs, trees, commits, refs — with real hashes from a real repo |
| **Everyday git** | The twelve commands behind most day-to-day use |
| **Branching & merging** | Merge vs rebase, conflicts, strategies |
| **Undoing & recovery** | reset/revert/restore/checkout, and the reflog |
| **GitHub & GitLab** | PRs vs MRs, Actions vs GitLab CI, branch protection |
| **Reference** | One-page cheat sheet |

Every claim about git's behaviour was **executed against a real repository**.
The hashes and command outputs on these pages are real.

---

## Local development

```bash
npm ci
npm run build     # content/*.md -> docs/
npm run serve     # preview on http://localhost:4283
npm run check     # links, slugs, modules and README counts
npm run check:diagrams  # parse every Mermaid block (needs a Chromium browser and network)
```

CI publishes the site: on a push to `main` it runs the checks, fails if `docs/`
was not rebuilt after a content change, and only then deploys `docs/` to GitHub
Pages (Settings → Pages → Source: GitHub Actions). Pages marked `status: draft`
are left out; preview them with `npm run build -- --drafts`, and do not commit
that build.

---

## Companion handbooks

| Repo | Covers |
|---|---|
| [dsa-handbook](https://github.com/SAGARCHRY0777/dsa-handbook) | Coding interviews |
| [system-design-handbook](https://github.com/SAGARCHRY0777/system-design-handbook) | The system design round |
| [llm-handbook](https://github.com/SAGARCHRY0777/llm-handbook) | LLM systems |
