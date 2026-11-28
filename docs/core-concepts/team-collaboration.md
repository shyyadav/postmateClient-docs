---
title: "Git Sync and Team Collaboration for API Collections, Free | Postmate Client"
description: "Share API collections, environments and data tables with your team through your own Git repo. Free Git sync in VS Code: no login, no cloud, no paid plan. Secret values stay in your OS keychain."
keywords: ["git sync api collections", "share api collections with team", "thunder client git sync alternative", "team collaboration api client vs code", "commit postman collection to git", "free api client team sharing"]
---

# Git Sync and Team Collaboration

Postmate Client stores your collections, environments and data tables as plain JSON and CSV files. Put those files in your project's repository and your team shares them the same way it shares code: commit, push, pull, review in a pull request.

There is no Postmate sync service, no account and no paid team plan. Git does the syncing, on whatever host you already use: GitHub, GitLab, Bitbucket, Azure DevOps or a server in your own network.

## Turn it on

1. Open the project folder in VS Code.
2. In the Postmate sidebar, click the **⋯** menu at the top and choose **Postmate Settings**. VS Code opens its settings already filtered to Postmate's options.

   ![Postmate Client sidebar menu with the Postmate Settings option, used to turn on Git sync for team collaboration](/postmate-settings-menu.png)

3. Click the **Workspace** tab at the top of the settings, then check **Use Workspace As Project Dir** (`postmate.useWorkspaceAsProjectDir`).

   ![Use Workspace As Project Dir setting in VS Code, which stores Postmate collections in the project for Git sync](/postmate-workspace-setting-tab.png)

::: tip Use the Workspace tab
Set it as a **Workspace** setting, not a User setting. As a User setting it would apply to every folder you open. As a Workspace setting it is saved in `.vscode/settings.json`, so you can commit it and every teammate gets the same behavior.
:::

## What happens next

You don't need to set anything else up. As soon as you check the box, Postmate does the rest, in this order:

1. **Asks whether to copy your existing data.** If you already have collections, Postmate offers to copy them from VS Code's global storage into the project. Choose **Yes** to bring them along, or **No** to start with an empty project. The originals are not deleted.
2. **Updates `.gitignore` for you.** Postmate adds its machine-specific files (history, log, reports and `certificates.json`) to your project's `.gitignore` and shows a message listing what it added. Nothing to edit by hand. [Details below](#the-gitignore-entries-postmate-adds).
3. **Asks you to reload the window.** Choose **Reload Now**. From then on, Postmate reads and writes everything in the `.postmate/` folder at the root of your project.

After the reload, your collections are ready to commit.

## What goes in `.postmate/`

```
my-project/
├── .postmate/
│   ├── collections/            # one JSON file per collection    → commit
│   ├── data/                   # data tables as CSV               → commit
│   ├── postmate-envs.json      # all environments                 → commit
│   ├── postmateHeader.json     # default headers                  → commit
│   ├── certificates.json       # client certificate paths         → ignored
│   ├── postmate-history.json   # your request history             → ignored
│   ├── postmate.log            # log file                         → ignored
│   └── reports/                # collection run reports           → ignored
├── .vscode/settings.json       # postmate.useWorkspaceAsProjectDir → commit
└── .gitignore
```

## The `.gitignore` entries Postmate adds

Some files in `.postmate/` belong to one machine, not to the team. Postmate adds them to your project's `.gitignore` automatically:

```gitignore
# Postmate: machine-specific files (collections and environments stay shareable)
.postmate/postmate-history.json
.postmate/postmate.log
.postmate/reports/
.postmate/certificates.json
```

- **History and reports** can contain full request and response data, including values you would not want in a repo.
- **`certificates.json`** holds paths to certificate files on your machine, and can hold a certificate passphrase.
- **The log** is local diagnostic output.

Postmate only adds entries that are missing, and does nothing if the repository has no `.git` folder. If your `.gitignore` already ignores the whole `.postmate/` folder, Postmate leaves it alone. Remove that line if you want to share your collections.

## Secrets stay out of the repo

Environment files are safe to commit when you mark sensitive variables as **secret**. Click the lock icon on a variable in the environment panel, and its value moves to your operating system's keychain (Windows Credential Manager, macOS Keychain, or libsecret on Linux). The file keeps only a marker:

```json
{
  "QA": {
    "baseUrl": "https://qa.api.example.com",
    "apiToken": { "$secret": true }
  }
}
```

When a teammate pulls the repo, they see `apiToken` in the environment with no value. They enter their own value once, and it goes into their own keychain. If a request needs a secret that has not been set yet, Postmate stops with an error that names the missing variable, instead of sending a broken request.

Full details: [Secret Variables](/security/secret-variables).

::: warning Data tables are plain CSV
Secret marking applies to environment variables. Data table cells are stored as plain text in `.postmate/data/*.csv` and are committed with the rest of the folder. Columns with a `__` prefix are masked in reports and before anything reaches an AI agent, but the CSV file itself still contains the value. Keep passwords and tokens in a secret environment variable, not in a data table.
:::

::: tip Secret names across projects
The keychain stores a secret under its environment name and variable name. If two different projects both have a `QA` environment with an `apiKey` variable, they share one keychain entry. Give secrets project-specific names, such as `school-apiKey` and `shop-apiKey`, to keep them apart.
:::

## Day-to-day workflow

- **Adding or changing requests:** save in Postmate, then commit the changed file in `.postmate/collections/` like any other change. A teammate's update arrives with `git pull`. After pulling, run **Developer: Reload Window** from the Command Palette so the sidebar shows the updated collections.
- **Code review:** API changes and the requests that test them can go in the same pull request. Reviewers see the request diff as JSON.
- **Branches:** each branch carries its own version of the collections, so a feature branch can add requests for an endpoint that does not exist on `main` yet.

### Avoiding merge conflicts

Each collection is a single JSON file, and all environments live in `postmate-envs.json`. Two people editing the same collection, or environments, at the same time can produce a Git merge conflict, just as with any shared file. To keep them rare:

- Split large collections by team or area, so people mostly edit different files.
- Pull before you start editing, and commit small changes often.
- When a conflict happens, resolve it in VS Code's merge editor. The files are formatted JSON, so the conflicting blocks are easy to read.

## Run the same collections in CI

The [Postmate CLI](/ci-cd/cli-reference) finds the `.postmate/` folder in your repo and runs the committed collections. CI has no keychain, so secret values come from your CI system's secret store through environment variables:

```bash
POSTMATE_SECRET_APITOKEN=${{ secrets.API_TOKEN }} pmc run School QA
```

The variable name is `POSTMATE_SECRET_` plus the variable name in upper case, with any character that is not a letter or digit replaced by `_`. See [GitHub Actions](/ci-cd/github-action) for a full workflow.

## Coming from Thunder Client?

Thunder Client's Git Sync saves collections to a `thunder-tests` folder in your workspace. On its [pricing page](https://www.thunderclient.com/pricing), Git Sync is part of the paid Starter plan, and encrypted environments, its way to keep secret values safe in Git, are [an Enterprise plan feature](https://docs.thunderclient.com/features/environments/encrypted-envs). In Postmate both are free.

To move over:

1. [Import your Thunder Client collections](/import-export/migrate-from-thunder-client). Postmate can read them straight from Thunder Client's local storage, no export needed.
2. Turn on **Use Workspace As Project Dir** as shown above.
3. Mark tokens and passwords as secret in the environment panel.
4. Commit `.postmate/` and, once your team has switched, remove the `thunder-tests` folder.

## FAQ

### Is Git sync free?

Yes. There is no paid plan, no seat license and no login. Your collections are files in your repository, and Git does the rest.

### Do I need a Postmate account or server for my team?

No. Postmate has no accounts and no sync servers. Your Git host is the only shared place.

### Can teammates on Cursor, Windsurf or VSCodium use the same files?

Yes. Postmate is available on the VS Code Marketplace and Open VSX, and the `.postmate/` folder is the same on every editor.

### What if I don't want to share everything?

Keep the setting off and your data stays in VS Code's global storage on your machine, outside any repo. You can also add specific files, such as one collection, to `.gitignore` yourself.

### Where were my collections stored before?

In VS Code's global storage folder for Postmate. When you turn on the setting, Postmate offers to copy them into the workspace. The originals stay where they were.
