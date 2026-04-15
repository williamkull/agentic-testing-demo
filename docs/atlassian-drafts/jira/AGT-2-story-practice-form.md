## AGT-2 — Story: Practice Form

**Issue type:** Story
**Project:** AGT
**Epic Link:** AGT-1
**Status:** Done

### Description

As a user of the demo application, I can fill out a multi-field practice form and submit it, and I see a confirmation modal containing everything I entered. Mobile number is required and must be ten digits.

This story is the canonical target for Loop 1's first generated Playwright test run against the Practice Form page (`/forms/practice-form`).

### Acceptance criteria

1. **Happy path — modal opens with entered values**
   * **Given** a user on `/forms/practice-form`
   * **When** they fill all required fields (First Name, Last Name, Gender, Mobile = 10 digits) and click Submit
   * **Then** a confirmation modal opens showing the entered values keyed by field label.

2. **Mobile-required validation**
   * **Given** the form is partially filled with Mobile left empty
   * **When** the user clicks Submit
   * **Then** an inline "Mobile is required" error appears under the Mobile field and the confirmation modal does **not** open.

3. **10-digit mobile echoed in modal unchanged**
   * **Given** a valid 10-digit Mobile and all other required fields filled
   * **When** the user submits
   * **Then** the modal row for Mobile displays the same 10 digits with no reformatting.

### Non-functional

* Every interactive element must carry a stable `data-testid` (see `docs/SELECTORS.md`).
* DOB is a plain text input `YYYY-MM-DD`, not a native date picker.
