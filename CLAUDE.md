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

## Facts

- Numbers and claims in a description or in `README.md` must match the repository's own README and code. Do not invent them or round them up.
- The Open source section lists a pull request as merged only when it is merged.

## Writing

- Plain sentences, sentence case, no marketing words.
- Commit messages and pull request titles are one plain sentence that says what changed.
