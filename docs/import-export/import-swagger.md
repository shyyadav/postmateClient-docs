---
title: "How to Import from Swagger in Postmate Client (Step-by-Step Guide)"
description: "Learn how to import a Swagger or OpenAPI spec into Postmate Client to instantly generate a fully parameterized API collection — no manual setup required."
keywords: ["import swagger postmate client", "openapi import VSCode", "postmate client swagger collection", "generate API collection from OpenAPI", "swagger to postman collection", "postmate client tutorial"]
head:
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": "How to Import Swagger in Postmate Client",
        "headline": "How to Import Swagger in Postmate Client",
        "description": "Learn how to import Swagger or OpenAPI into Postmate Client (PMC) and instantly generate fully structured, parameterized API collections inside VS Code without manual setup.",
        "thumbnailUrl": "https://img.youtube.com/vi/I7Grx8RIWzw/maxresdefault.jpg",
        "uploadDate": "2026-04-10T00:00:00Z",
        "contentUrl": "https://www.youtube.com/watch?v=I7Grx8RIWzw",
        "embedUrl": "https://www.youtube.com/embed/I7Grx8RIWzw",
        "author": {
          "@type": "Person",
          "name": "Shyam Narayan Yadav"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Postmate Client"
        }
      }
date: "2026-04-10"
---

# How to Import from Swagger in Postmate Client (Step-by-Step Guide)

Manually creating API requests from Swagger files can be slow and error-prone. **Learn how to import a Swagger or OpenAPI spec into PMC instantly**.

Postmate Client (PMC) is a lightweight Postman alternative for VS Code.

You can generate a fully structured, **parameterized API collection right inside your editor in seconds** — no manual request creation or copy-pasting URLs. Just point PMC at your spec, check the data table it prepares, and create the collection.

This guide walks you through the complete process, step by step.

You can also [migrate from Postman collections](/import-export/migrate-from-postman) if you're switching tools.

## What Is "Import from Swagger" in Postmate Client?

**Import from Swagger** is a built-in feature in Postmate Client that reads a Swagger 2.0 or OpenAPI 3.x specification in JSON format and creates:

- A **named collection** of API requests organized by resource/tag
- **Parameterized endpoints**, with path and query parameters as variables
- A **data table** with a column for each of those parameters, which you review and edit before it is created

This saves developers hours of manual collection setup and is especially useful when onboarding to a new API, generating a full test suite, or keeping your collection in sync with an evolving spec.

## Prerequisites

- [Postmate Client](https://marketplace.visualstudio.com/items?itemName=PostMate-lab.postmate) extension installed in VS Code
- A valid Swagger 2.0 or OpenAPI 3.x spec in JSON format, as a URL or a local file

## Step 1: Open Import Swagger in Postmate Client

In the **Postmate Client sidebar**, open the **Collections** tab. Click the **☰** menu next to the search box and select **Import Swagger**.

![Postmate Client sidebar in VS Code with the ☰ menu open and Import Swagger highlighted](/swagger-import-menu.png)
*Open the ☰ menu in the Collections tab and select Import Swagger.*

## 🎥 Video Walkthrough

Watch how to import a Swagger / OpenAPI spec into Postmate Client.

> The video was recorded with an earlier version. The menu has moved since then, and the data table review in Step 5 is new.

<YouTubeEmbed id="I7Grx8RIWzw" title="How to import Swagger into Postmate Client" />

## Step 2: Configure the Import from Swagger Form

The **Import From Swagger** panel opens. Fill in these fields:

![Postmate Client Import From Swagger form with Swagger Source, Collection Name, Base Url, Parameterize Requests and Data Table Name fields](/swagger-import-select.png)
*The Import From Swagger form in Postmate Client.*

### Swagger Source URL

Enter the URL to your OpenAPI or Swagger spec, or click **Browse** to select a local `.json` file.

**Example:**
```
https://petstore3.swagger.io/api/v3/openapi.json
```

> The spec must be JSON. If yours is YAML, convert it to JSON first.

The spec is fetched with the same proxy and client certificate settings as your requests.

### Collection Name

Give your new collection a meaningful name. This will appear in the PMC sidebar.

**Example:**
```
My Pet Store
```

### Base URL

Enter a variable for the base URL, for example <span v-pre>`{{baseUrl}}`</span>, or leave the field blank to use the server URL from the spec.

**Example:**
```
{{baseUrl}}
```

If you use a variable, add it to your [environment](/core-concepts/environments) before you send a request. For the Petstore example above, set `baseUrl` to `https://petstore3.swagger.io/api/v3`.

> **When to fill this in:** some OpenAPI 3.x specs only contain a relative server URL, such as `/api/v3` in the Petstore example. Postmate Client can't tell the host from that, so enter a base URL yourself.

### Parameterize Requests

This checkbox controls how path and query parameters are handled:

| Setting | Path and query parameters | Data table |
|---|---|---|
| ✅ **Checked** | Become variables, for example <span v-pre>`/pet/{{petId}}`</span> | Created, after you review it |
| ☐ **Unchecked** | Query parameters get the default or first allowed value from the spec. Path parameters stay as `{petId}` for you to fill in | Not created |

> **Recommended:** Keep this checked. You can then run the same request with different values from the data table.

### Data Table Name

This field is visible while **Parameterize Requests** is checked. Enter a name for the data table, or leave it empty: when you click **Fetch**, Postmate Client fills in a name based on the collection, such as `My Pet Store-data`. You can still change it.

## Step 3: Fetch the Spec and Select Requests to Import

Click the **Fetch** button. It shows "Fetching..." until the spec has loaded.

Postmate Client will parse your Swagger/OpenAPI spec and display a **"Select Requests to Import"** panel on the right, listing every discovered API endpoint.

![Postmate Client showing fetched requests from the Petstore OpenAPI spec with Method, Path, and Summary columns](/swagger-import-fetched.png)
*PMC automatically fetches and lists all endpoints from the spec — ready to select.*

Each row in the list shows:

- **Method** — GET, POST, PUT, DELETE, PATCH
- **Path** — e.g., `/pet`, `/store/order/{orderId}`
- **Summary** — a human-readable description pulled from the spec

### Select Which Requests to Import

Use the controls at the top of the list:

| Button | Action |
|---|---|
| **Select All** | Import every endpoint |
| **Unselect All** | Start with a clean slate |
| Individual checkboxes | Import only specific endpoints |

> **Tip:** Select all to generate a complete API test suite in one click, or cherry-pick only the endpoints relevant to your current feature or sprint.

The data table only gets columns for parameters that your selected requests use.

## Step 4: Click Generate Collection

Click **Generate Collection**. What happens next depends on your import:

- **A collection with this name already exists:** Postmate Client asks whether to replace it. Cancel to keep it and choose another name.
- **Parameterize Requests is checked:** the **Review Data Table** window opens (Step 5). Nothing has been saved yet.
- **Parameterize Requests is unchecked, or the selected requests have no parameters:** the collection is created right away, without a data table.

## Step 5: Review the Data Table

The **Review Data Table** window shows exactly what will be created. Default values, examples and allowed values from the spec are already filled in. For example, the `status` column gets one row each for `available`, `pending` and `sold`.

![Review Data Table window in Postmate Client with an editable grid of Petstore parameters such as status, petId and orderId](/swagger-import-review.png)
*Edit the data table like a spreadsheet before it is created.*

| To | Do this |
|---|---|
| Change a value or a column name | Click the cell and type |
| Add a row | Type in the empty last row |
| Add a column | Click **+** at the end of the header row |
| Remove a row or column | Hover over the row or column header and click **✕** |
| Move between rows | Press **Enter**, **↑** or **↓** |
| See more of a large table | Drag an edge or corner of the window. Drag the title to move it |

Empty rows are not saved. If you rename a column, use the new name in your requests too, because a request finds its value by the column name.

Click **Create** to save the collection and the data table. If a data table with the same name exists, you are asked before it is replaced. **Cancel** closes the window without saving anything.

The collection appears in your sidebar, organized into folders that follow the tags in your spec.

![Postmate Client showing the generated My Pet Store collection with pet, store, and user folders and all requests](/swagger-import-generated.png)
*The generated collection, with one folder per tag.*

## Step 6: Send a Request with the Data Table

1. Open a request, for example `findPetsByStatus`.
2. In **Data table**, at the bottom of the request panel, select the new table (`My Pet Store-data`).
3. In **Data row**, pick a row.
4. Click **Send**.

To run several rows at once, open the collection's **•••** menu, click **Run Collection**, and select the table under **Data**.

## The Result: A Fully Parameterized API Collection

After generating, you'll have:

✅ **A well-structured collection** organized by resource (e.g., `pet`, `store`, `user`)  
✅ **Parameterized requests**, with variables instead of fixed IDs and query values  
✅ **A data table** you have checked, with the values your requests need

Unlike Postman, Postmate Client (PMC) generates parameterized collections directly from Swagger without requiring cloud sync or external accounts.

**Example collection structure (Petstore spec):**

```
My Pet Store/
├── pet/
│   ├── PUT  updatePet
│   ├── POST addPet
│   ├── GET  findPetsByStatus
│   ├── GET  findPetsByTags
│   ├── GET  getPetById
│   ├── POST updatePetWithForm
│   ├── DEL  deletePet
│   └── POST uploadFile
├── store/
│   ├── GET  getInventory
│   ├── POST placeOrder
│   ├── GET  getOrderById
│   └── DEL  deleteOrder
└── user/
    ├── POST createUser
    ├── POST createUsersWithListInput
    ├── GET  loginUser
    ├── GET  logoutUser
    ├── GET  getUserByName
    ├── PUT  updateUser
    └── DEL  deleteUser
```

## Quick Reference Summary

| Step | What to Do |
|---|---|
| 1 | Open the **☰** menu in the Collections tab → **Import Swagger** |
| 2 | Paste your Swagger/OpenAPI spec URL (or Browse for a local JSON file) |
| 3 | Set a Collection Name and, if needed, a Base URL |
| 4 | Keep **Parameterize Requests** checked (recommended) and, if you like, set a Data Table Name |
| 5 | Click **Fetch** to load all endpoints |
| 6 | Select the requests you want to import |
| 7 | Click **Generate Collection** |
| 8 | Review the data table and click **Create** |

## Common use cases:
- Onboarding to a new API quickly
- Generating API test collections
- Keeping collections in sync with backend changes

## Frequently Asked Questions

### What file formats does Postmate Client support for Swagger import?

Postmate Client imports OpenAPI 3.x and Swagger 2.0 specs in **JSON** format, from a URL or a local file. Convert a YAML spec to JSON before you import it.

### What is the difference between Parameterize Requests checked vs unchecked?

Both create one request per endpoint. When **checked**, path and query parameters become variables (e.g., <span v-pre>`{{petId}}`</span>), and their values go into a data table. When **unchecked**, query parameters get a fixed value from the spec, path parameters stay as `{petId}`, and no data table is created.

### Can I change the data table before it is created?

Yes. After you click **Generate Collection**, the **Review Data Table** window lets you edit values, rename columns, and add or remove rows and columns. Nothing is saved until you click **Create**.

### What happens if the collection or data table already exists?

Postmate Client asks before it replaces either one. Replacing a collection replaces all its requests, including tests and scripts you added to them. The collection's documentation is kept.

### Can I import only some endpoints from a Swagger spec?

Yes. After clicking Fetch, you can use the individual checkboxes in the "Select Requests to Import" panel to choose exactly which endpoints to include. Use **Unselect All** first to start from scratch, then check only the ones you need.

### Does Postmate Client automatically detect the base URL from the spec?

Yes, if the spec contains a full server URL. With the Base URL field blank, Postmate Client uses the first entry in `servers` (OpenAPI 3.x) or `host` and `basePath` (Swagger 2.0). If `servers` only has a relative URL such as `/api/v3`, enter the base URL yourself.

### Is Postmate Client the same as Postman?

No. Postmate Client is a VS Code extension that provides API testing features similar to Postman, but directly inside your editor. It supports importing from Swagger, cURL, and Postman collection formats.

## Share Your Feedback

Tried the Import from Swagger feature? We'd love to hear what you think.

> **[Try PMC now →](https://marketplace.visualstudio.com/items?itemName=PostMate-lab.postmate)**

