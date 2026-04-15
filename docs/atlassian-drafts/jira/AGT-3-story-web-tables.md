## AGT-3 — Story: Web Tables CRUD

**Issue type:** Story
**Project:** AGT
**Epic Link:** AGT-1
**Status:** Done

### Description

As a user of the demo application, I can add, edit, search and delete rows in the Web Tables page (`/elements/web-tables`). Initial table is seeded with three rows so the page is never empty on load.

### Acceptance criteria

1. **Add row**
   * **Given** the Web Tables page with the seeded rows visible
   * **When** a user clicks Add, fills the registration form with a valid row and clicks Submit
   * **Then** the new row appears in the table below the existing seeded rows.

2. **Search filters visible rows**
   * **Given** existing rows
   * **When** the user types a substring into the search box
   * **Then** only rows containing that substring in any column remain visible; clearing the search restores the full list.

3. **Delete removes a row**
   * **Given** a row with id `N`
   * **When** the user clicks the Delete button on that row
   * **Then** the row is removed from the table and its id no longer resolves in the DOM.

### Non-functional

* Every Add / Edit / Delete / Search element has a stable `data-testid` per `docs/SELECTORS.md`.
* Row state is in-memory (client-side); no backend endpoint required for this story.
