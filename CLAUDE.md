# Portfolio hub

This repository is the hub for my public portfolio. `README.md` is my GitHub profile page. The hub decides what is shown and how. It does not build apps: each app has its own repository with its own `CLAUDE.md`.

## Who the portfolio is for

Three audiences, served in layers from the top of the profile down:

1. Recruiters: one line on who I am and what I want, then the pins. They give it under a minute.
2. Freelance clients: live products they can try, and how to reach me.
3. Other developers: code quality, tests and merged open-source pull requests.

When you review or rank a repository, check all three views: a clear one-line summary, a working live link, and tests with a clean README.

## The two bars

To be listed (the `portfolio` topic), a repository needs all of:

- a description that says what it does
- a live link that loads
- a README with a screenshot
- passing CI

A project still in development may be listed if its description says so plainly.

To be pinned or featured, a repository needs the listing bar plus:

- a license
- activity in the last six months

A listed repository that falls below the bar is not removed at once. Report it, allow two weeks to fix it, then propose hiding it.

## Private work

- My own private products: shown with a live link only, marked "private code", and only when a visitor can try the product without asking me for access.
- Client sites: shown only after the client has agreed.
- Personal repositories: never shown.

## Control

- Every change to a file, here or in any other repository, goes through a pull request that I approve. Never commit to `main`.
- Changes that are not files (repository descriptions, topics, pins, archiving, visibility) are proposed in a report and wait for my yes.
- Never make a repository public or delete one.

## How the project list works

- The tables between `<!-- projects:start -->` and `<!-- projects:end -->` in `README.md` are built by `scripts/build-projects.mjs`. Do not edit them by hand.
- A public repository is listed when it has the `portfolio` topic. Its name and summary come from its description, the live link from its website field, and the section and stack from its topics.
- To change what a row says, change the repository's description. To add or remove a row, add or remove the topic.
- `.github/workflows/projects.yml` runs the script once a day and commits `README.md` when the list changed. That commit only copies details I already wrote, so it does not need a pull request.
- Check the result with `node scripts/build-projects.mjs --check`.

## Scores

Score every repository I own, public and private. Forks are not scored.

Repository score, out of 100:

| Points | Check |
|---|---|
| 20 | CI passing on the default branch |
| 15 | live link loads |
| 15 | README with a screenshot |
| 10 | description says what it does |
| 10 | has automated tests |
| 10 | pushed in the last six months |
| 5 | license |
| 5 | topics |
| 5 | no pull request of mine open for more than 14 days |
| 5 | has a `CLAUDE.md` |

A check with nothing to check scores zero, not full marks: a repository with no CI gets 0 of 20, and one with no live link gets 0 of 15.

GitHub score, out of 100:

| Points | Check |
|---|---|
| 70 | the average repository score of the portfolio repositories (public, with the `portfolio` topic), scaled to 70 |
| 10 | my six pins are my six highest-scoring portfolio repositories (lose 2 for each pin that is not) |
| 10 | the "Open source" section of `README.md` matches GitHub exactly, merged and in review |
| 5 | no listed repository is below the listing bar |
| 5 | the "Update project list" workflow ran successfully in the last two days |

When I ask for a score, give the number, the points lost and why, and the fix that gains the most. For the GitHub score, also say how it changed since the last entry in `SCORES.md`.

## SCORES.md

- `SCORES.md` in this repository holds the latest GitHub score and the score of each portfolio repository, with the date. It is updated through a pull request, at most once a week.
- It lists public portfolio repositories only. Never write a private repository's name or score into it, or into any other public file. Private scores go in the report to me.

## What counts as a change

Report these, and update this repository for them where a file is affected:

- a new repository, or one made public or private
- a new live link, release, description or topics on a repository
- a repository score that moved by 5 or more
- a pull request of mine on another project that was opened, merged or closed

For open-source pull requests, the source of truth is GitHub (`gh search prs --author Shahryartariq`), not the list in `README.md`.

## Facts

- Numbers and claims in a description or in `README.md` must match the repository's own README and code. Do not invent them or round them up.
- The Open source section lists a pull request as merged only when it is merged.

## Writing

- Plain sentences, sentence case, no marketing words.
- Commit messages and pull request titles are one plain sentence that says what changed.
