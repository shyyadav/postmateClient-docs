---
title: "Postmate CLI Goes Open Source: A Free API Testing CLI for CI/CD"
description: "pmc is a free, open source API testing CLI. Run API collections in GitHub Actions or any CI/CD pipeline, with no account. See what is open and what is not."
date: 2026-12-22
author: Shyam Yadav
head:
  - - meta
    - name: keywords
      content: open source api testing cli, postmate cli, pmc cli, open source postman cli alternative, newman alternative, api testing ci cd, mcp server cli, mit license api tool
---

# Postmate CLI Goes Open Source: A Free API Testing CLI for CI/CD

`pmc`, the Postmate CLI, is now an open source API testing CLI under the MIT license. It runs your Postmate Client collections from the terminal and in CI/CD. The code is on GitHub at [postmate-client/postmate-cli](https://github.com/postmate-client/postmate-cli).

## What the CLI does

You build and debug API requests in VS Code with [Postmate Client](/getting-started/introduction). `pmc` then runs the same collections anywhere Node.js runs:

- **API tests in CI/CD**, in GitHub Actions, GitLab CI, Jenkins or any other pipeline. A failed assertion fails the build.
- **Data-driven API testing**, with one run per row of a [CSV data table](/data-driven/data-tables).
- **HTML and JSON test reports** after every run.
- **Client certificates (mTLS) and corporate proxies.**
- **An MCP server**, so an AI agent can send your saved requests in CI.

Looking for a Newman or Postman CLI alternative? You can [import your Postman collections](/import-export/migrate-from-postman) into Postmate Client, then run them with `pmc`.

## Why I opened it

The CLI runs inside your pipeline, right next to your API secrets. You install it from npm, hand it a token, and let it call your services on every push.

That is a lot of trust to ask for in a tool you can't look inside. Now you can.

## What you can check for yourself

It's a small codebase, about 400 lines of TypeScript, so you can read all of it in one sitting. Good places to start:

| If you want to know | Read |
| --- | --- |
| How your secrets are picked up from `--secret` and `POSTMATE_SECRET_*` | `src/utils/secretResolver.ts` |
| What gets printed to your CI logs | `src/utils/cliLogger.ts` |
| What an AI agent is allowed to send through `pmc mcp` | `src/mcpCommand.ts` |
| What makes a run pass or fail | `src/index.ts` |

## What stays closed

Not everything is open, and I'd rather say so here than have you find out later.

- **The core engine, `@postmate/core`, is not open source.** The CLI hands your requests to it, and it does the sending, scripting and assertions. It is free to use, including at work.
- **The VS Code extension is not open source.** It is free for personal and commercial use.

So reading the CLI doesn't show you everything that happens to a request. For the rest, you can watch the network traffic yourself. The [security page](/security) shows how to do that with mitmproxy.

## What changes for you

If you already use `pmc`, nothing in your pipeline needs to change. It is still free, with no account and no limit on runs.

Version 0.4.4 is the first release under the MIT license. It also fixes a bug in `pmc mcp`, where request logs were mixed into the messages meant for the AI agent. If you use `pmc mcp`, update:

```bash
npm install -g @postmate/cli@latest
```

New to the CLI? Start with the [CLI Reference](/ci-cd/cli-reference), or copy the [GitHub Actions workflow](/ci-cd/github-action).

## Get involved

- **Found a bug or want a feature?** [Open an issue](https://github.com/postmate-client/postmate-cli/issues).
- **Want to change something?** Read [CONTRIBUTING.md](https://github.com/postmate-client/postmate-cli/blob/main/CONTRIBUTING.md) and send a pull request.
- **Found a security problem?** Please report it privately, using **Report a vulnerability** on the repository's Security tab.

If you read the code and something looks wrong, tell me. That's the point of opening it.
