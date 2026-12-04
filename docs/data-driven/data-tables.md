---
canonical: https://www.postmateclient.com/data-driven/data-tables
title: Data Tables in VS Code | Postmate Client (Data-Driven API Testing)
description: Run data-driven API testing in VS Code with Postmate Client. Create CSV data tables, pick one per request or attach it to an environment, and parameterise requests — privacy-first, no login.
---

# Data Tables in Postmate Client (Data-Driven API Testing in VS Code)

Run **data-driven API testing in Visual Studio Code** using Postmate Client. Data Tables let you parameterise API requests with CSV datasets, so you can test multiple scenarios with different inputs — without editing the request between runs.

Postmate Client is a privacy-first **Postman alternative** that keeps all your test data local. Data tables are plain `.csv` files stored on your machine — attach one to an environment as its default, or pick any table right in the request panel — and they are never synced to any cloud.

This makes Postmate Client ideal for **data-driven API testing in VS Code** — similar to Postman's Collection Runner with CSV data, but fully local, free, and login-free.

<img src="/datatableRequest.gif" alt="Selecting a row of CSV data while sending an API request in Postmate Client — data-driven testing in VS Code" width="100%" style="border-radius:8px;border:1px solid rgba(255,255,255,0.08);margin:1rem 0" />

## What is a Data Table in API Testing?

A Data Table is a structured dataset — stored as a CSV file — used to run API requests with multiple inputs.

- Each **column** = a variable name
- Each **row** = one test case
- Reference any column anywhere variables work, using <span v-pre>`{{variableName}}`</span>

Example: an API test data table called `test-users`

| username | password | expectedStatus |
|---|---|---|
| alice@example.com | pass123 | 200 |
| bob@example.com | wrongpass | 401 |
| admin@example.com | admin123 | 200 |

**Perfect for:**

- Login API testing with multiple credentials
- Negative and edge-case test scenarios
- Bulk API validation across realistic inputs
- Regression testing with environment-specific data

## How to Create a Data Table

Postmate Client creates data tables as native `.csv` files inside VS Code — no proprietary format, no special editor.

**Steps:**

1. Open the **Env** tab in the Postmate Client sidebar.
2. Click the **hamburger menu** next to the search box.
3. Select **Create Data Table**.
4. Enter a name for the table and press Enter.

Postmate Client creates a new `.csv` file and opens it in VS Code's native editor. The new table also appears in the **Data Tables** list in the left panel.

<img src="/data-table-create-and-list.png" alt="Creating a data table in Postmate Client — list of environments, list of CSV data tables, and example CSV with _dtag column open in VS Code editor" width="100%" style="border-radius:8px;border:1px solid rgba(255,255,255,0.08);margin:1rem 0" />

Now add your columns and rows. The first row of the file is the **header** (your column names), and every row after that is a test case.

```csv
name,address,email,phone
shyam,austin,aa@b.com,3535
Lad,california,ba@b.com,454543534545
tiku,stamford,ac@b.com,4545435435
```

::: tip
The first row must be a header row. Without column names in the first row, Postmate Client cannot map values to <span v-pre>`{{variable}}`</span> references in your requests.
:::

## CSV Format Rules

Because data tables are plain CSV files, standard CSV rules apply. The most common gotcha:

**Values containing commas must be wrapped in double quotes.**

```csv
name,address
Alice,"123 Main St, Austin"
Bob,456 Pine Ave
```

Without the quotes, `123 Main St, Austin` would be split into two columns. With the quotes, it stays as one value across the entire row.

Other CSV essentials:

- **Header row required** — first row defines column names
- **One row per test case** — newlines separate rows
- **Quote anything with commas, quotes, or newlines** — `"abc, xyz"`, `"he said ""hi"""`
- **Quoting also controls data types** — quoted values are sent as strings, unquoted numbers as numbers. See [Data Types in CSV Values](#data-types-in-csv-values-numbers-strings-and-arrays) below.
- **No empty header cells** — every column needs a name
- **Reserved column name** — `_dtag` is reserved for [Data Tagging](/data-driven/data-tagging)

::: tip
Some users pair Postmate Client with the rainbow-csv VS Code extension for colour-coded CSV columns while editing. It is purely a visual aid — Postmate Client does not require any plugins to read or write data tables.
:::

## Data Types in CSV Values (Numbers, Strings, and Arrays)

When you select a data row and send a request, Postmate Client infers the data type of each value from how it is written in the CSV:

| Value in CSV | Sent in request body as | Type |
|---|---|---|
| `123` | `123` | number |
| `"123"` | `"123"` | string |
| `hello` | `"hello"` | string |
| `"123,101"` | `[123, 101]` | array of numbers |
| `"""123"",""101"""` | `["123", "101"]` | array of strings |

**The rules:**

- **Unquoted numeric values become numbers.** `123` is sent as the number `123`.
- **Quoted values always stay strings.** Wrap a value in double quotes to prevent number conversion — essential for zip codes, phone numbers, and IDs with leading zeros (`"00042"` is sent as `"00042"`, not `42`).
- **Quoted values containing commas become arrays.** `"123,101"` is sent as `[123, 101]`. Each element is type-inferred individually — quote an element (escaped as `""123""` in the raw file) to keep it a string.

::: tip
If you edit data tables in Excel or Google Sheets, the escaping is handled for you. To send an array of strings, type `"123","101"` in the cell — the doubled-quote form (`"""123"",""101"""`) is written to the file automatically on save.
:::

**Example:**

```csv
email,password,studentId,studentIds
m4@example.com,Test@123,"123","456,789"
```

produces this request body:

```json
{
  "email": "m4@example.com",
  "password": "Test@123",
  "studentId": "123",
  "studentIds": [456, 789]
}
```

## How to Attach a Data Table to an Environment

Attaching a table makes it the environment's **default data table**: every request uses it automatically whenever that environment is active. Attaching is optional — you can also [pick any table in the request panel](#pick-a-data-table-in-the-request-panel).

**Steps:**

1. Open the **Env** tab in the sidebar.
2. Open the environment you want to attach the table to (e.g. Dev).
3. At the top of the environment editor, **select the data table** from the dropdown.
4. Click **Attach**.

A new `dataTableName` entry appears in the environment, recording the attachment.

<img src="/data-table-attach-to-env.png" alt="Attaching a CSV data table to an environment in Postmate Client — dropdown selector and Attach button in the environment editor" width="100%" style="border-radius:8px;border:1px solid rgba(255,255,255,0.08);margin:1rem 0" />

Once attached:

- The table is that environment's default until you detach it
- Switching environments automatically switches to the new environment's default table
- The attachment persists across VS Code sessions
- No need to re-select the table every time you send a request

## How to Detach a Data Table

To remove the link between a data table and an environment, **delete the `dataTableName` entry** from the environment editor and save. The table itself is not deleted — only the link is removed. The CSV file stays on disk and is still available to attach to any other environment.

## Pick a Data Table in the Request Panel

At the bottom of the request panel, the **Data table** menu sits next to the **Data row** field. Use it to switch tables without touching your environments. The menu only chooses which table your requests use — to view or edit a table, open its CSV file from the **Env** tab in the sidebar.

<img src="/request-panel-data-table-menu.png" alt="Data table menu open in the Postmate Client request panel — Env default, No data table and every CSV data table listed, with a selected Data row next to it" width="100%" style="border-radius:8px;border:1px solid rgba(255,255,255,0.08);margin:1rem 0" />

| Option | What it does |
|---|---|
| **Env default (*table*)** | Uses the table attached to the active environment. Shows **Env default (none)** if the environment has no table attached. |
| **No data table** | Sends requests without data rows. |
| *Any table name* | Uses that table, whether or not it is attached to an environment. |

How the selection behaves:

- **One selection for every request panel** — pick a table in one panel and all open request panels switch to it.
- **Remembered across restarts** — your pick stays until you change it.
- **Changing the environment resets it** — switching environments goes back to that environment's default table.
- **The Data row is cleared when the table changes**, so a row from another table is never sent.
- **Rename and delete are handled** — renaming the selected table keeps it selected; deleting it switches back to the environment's default.
- The list updates automatically when you create, import, clone, rename, or delete a table.

Long table names are shortened with "…" — hover over an option to see the full name.

## Environment-Scoped Data Tables

Unlike most API tools, Postmate Client makes data tables **environment-scoped**. Each environment can have its own attached table, so:

- **Dev** can use `dev-users.csv` with safe test accounts
- **Staging** can use `staging-customers.csv` with realistic but anonymised data
- **Production** can use `prod-readonly.csv` with non-destructive scenarios

When you switch environments using the **Env** dropdown in the request panel, the active data table switches to that environment's default automatically — even if you had picked a different table. No reconfiguration, no risk of accidentally running staging data against production.

This is ideal for:

- Environment-specific testing
- Safe production validation
- Clean separation of test data per stage
- Teams sharing data tables through Git while keeping per-environment scope

## Using Data Tables in API Requests

Once a data table is active — attached to the current environment, or picked in the request panel's **Data table** menu — reference any column using standard variable syntax, exactly like an environment variable:

```http
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email":    "{{username}}",
  "password": "{{password}}"
}
```

**To run a request with a specific row:**

1. Select the environment in the **Env** dropdown.
2. At the bottom of the request panel, leave the **Data table** menu on **Env default**, or pick another table.
3. Pick a row in the **Data row** field — start typing to filter rows by any value.
4. Click **Send**.

Postmate Client substitutes the row's values into every <span v-pre>`{{variable}}`</span> reference at send time. Change the row, click Send again — you have just run the same request against different inputs without touching the request configuration.

This is the [3-second workflow](/getting-started/three-second-workflow): pick environment, pick data row, click Send.

## Filtering Rows with Data Tagging

For large data tables — hundreds or thousands of rows — you can filter which rows appear in a request's **Data row** list using **data tagging**.

Add a `_dtag` column to your CSV, tag rows with one or more space-separated tags, and select tags in the request's **Settings** tab. Only rows that match a selected tag will be available to that request — perfect for keeping account-related rows scoped to account requests, payment rows scoped to payment requests, and so on.

→ See [Data Tagging](/data-driven/data-tagging) for the full guide.

## Run All Rows with Collection Runner

For data-driven test automation, use the **Collection Runner** to execute API tests across every row in a data table automatically.

- Iterates through each row in order
- Runs the full request flow for each row (including pre-request scripts and post-request tests)
- Generates pass/fail results per row
- Produces an HTML or JSON report for the entire run

<img src="/collectionRunDatatable.gif" alt="Running data-driven API tests across all CSV rows using Collection Runner in Postmate Client" width="100%" style="border-radius:8px;border:1px solid rgba(255,255,255,0.08);margin:1rem 0" />

Ideal for:

- Automated API testing in CI/CD
- Regression testing across realistic inputs
- Bulk validation before a release
- Reproducing a customer-reported issue across multiple accounts

→ See [Collection Runner](/data-driven/collection-runner) for the full guide.

## Import CSV for API Testing

Already have test data in a CSV file from another tool, a spreadsheet, or a database export?

You can use it directly — Postmate Client data tables **are** CSV files. The simplest workflow:

1. Create a new data table (Env tab → hamburger menu → Create Data Table)
2. Open the generated `.csv` file in VS Code
3. Paste your existing CSV content over it, or replace the file contents entirely
4. Save

The table is immediately available to attach to any environment.

## Key Behaviours

- **Unlimited tables** — create as many tables as your project needs, with no row or column limits.
- **Environment defaults** — attach a table to an environment to make it that environment's default; switching environments switches to its default table.
- **Pick any table per session** — the request panel's **Data table** menu switches tables without changing your environments, for every open request panel.
- **Persistent** — attachments and your Data table pick are both remembered across sessions.
- **Native CSV format** — tables are plain `.csv` files you can edit in VS Code, share via Git, and process with any external tool.
- **Works anywhere variables work** — reference <span v-pre>`{{columnName}}`</span> in URLs, headers, request bodies, auth tokens, and test scripts.
- **Local-only** — data tables never leave your machine. No cloud sync, no telemetry.
- **Optional tagging** — use a `_dtag` column to scope rows to specific requests. See [Data Tagging](/data-driven/data-tagging).

## Tips for Data-Driven API Testing

- **Name tables for purpose, not environment** — `users`, `accounts`, `payments` ages better than `dev-users-v2`, since the environment scope is handled by the attachment, not the filename.
- **Keep one table per concern** — a table per resource type (users, orders, products) is easier to maintain than one giant table covering everything.
- **Commit tables to Git** — since they are plain CSV files, your data tables version-control naturally alongside your code. PR reviewers can see exactly what test inputs changed.
- **Quote anything risky** — addresses, JSON snippets, full names with commas — wrap in double quotes to be safe.
- **Quote values that must stay strings** — phone numbers, zip codes, and IDs with leading zeros should be wrapped in double quotes to prevent automatic number conversion. See [Data Types in CSV Values](#data-types-in-csv-values-numbers-strings-and-arrays).
- **Use tags for large tables** — once a table grows past ~50 rows, add a `_dtag` column to keep the request-side dropdown manageable. See [Data Tagging](/data-driven/data-tagging).

## Frequently Asked Questions

**What format does Postmate Client use for data tables?**
Standard CSV files. There is no proprietary format — data tables are `.csv` files on your local disk that you can edit in VS Code, open in Excel, process with scripts, or commit to Git.

**Where are data tables stored?**
On your local machine, inside Postmate Client's data folder (under your VS Code user storage). Nothing is synced to any cloud or external service.

**Do I have to attach a data table to an environment to use it?**
No. Pick any table in the request panel's **Data table** menu. Attaching only makes a table the environment's default, so you don't have to pick it each time.

**Does picking a table in one request panel change the others?**
Yes. There is one Data table selection for every request panel, and it is remembered across restarts. Changing the environment switches back to that environment's default table.

**Can I attach the same data table to multiple environments?**
Yes. Attach the same CSV to Dev, Staging, and Prod if you want them to share the same test inputs. Or attach different tables for environment-specific data.

**Can I filter which rows are used for a specific request?**
Yes. Use [Data Tagging](/data-driven/data-tagging) to add a `_dtag` column to your CSV and select tags on a per-request basis. Only matching rows will be available to that request.

**Can I run an API test against every row in a data table?**
Yes. Use the [Collection Runner](/data-driven/collection-runner) to iterate the entire attached data table and produce pass/fail results per row.

**Does Postmate Client support CSV files with commas inside values?**
Yes. Standard CSV quoting rules apply — wrap any value containing a comma, quote, or newline in double quotes. See the [CSV Format Rules](#csv-format-rules) section above.

**How do I keep a numeric value as a string (e.g. a zip code or ID)?**
Wrap it in double quotes in the CSV. Unquoted `78701` is sent as the number `78701`; quoted `"78701"` is sent as the string `"78701"`. Quoted values containing commas are sent as arrays. See [Data Types in CSV Values](#data-types-in-csv-values-numbers-strings-and-arrays).

**Is data-driven testing in Postmate Client free?**
Yes. Every data-driven testing feature — unlimited data tables, environment defaults, the Data table menu, Collection Runner, tagging — is free forever. No paid tiers.

## Why Use Data Tables in Postmate Client?

If you are looking for:

- A **Postman alternative for data-driven API testing** in VS Code
- **Local-first API testing** with no cloud sync
- Better handling of **test data across environments**
- A **free, login-free** way to run parameterised API tests

Data Tables give you a clean, scalable way to manage API test inputs — and Data Tagging gives you precise control over which rows are used where.

## Learn More

- [Data Tagging](/data-driven/data-tagging) — filter data table rows by tag, per request
- [Collection Runner](/data-driven/collection-runner) — run a request across every row automatically
- [Environments & Variables](/core-concepts/environments) — manage values per environment
- [Building Requests](/core-concepts/building-requests) — the full request panel reference
- [The 3-Second Workflow](/getting-started/three-second-workflow) — pick env, pick row, send