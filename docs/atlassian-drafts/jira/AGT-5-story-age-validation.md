## AGT-5 — Story: Add age validation to Practice Form

**Issue type:** Story
**Project:** AGT
**Epic Link:** AGT-1
**Status:** In Progress (backlog until demo day)

### Description

As a user of the Practice Form, I can enter my age, and the form prevents submission if I am under 18. This story is implemented on a pre-opened feature branch (`feature/AGT-5-age-validation`) that is merged live during the demo to simulate a realistic release cadence.

**Hidden regression risk (the whole point of the demo):** the implementation refactors form validation into a centralized `validate()` helper, and in doing so inadvertently drops the Mobile-required check. This is Bug B — Loop 2's Defect Reporter is expected to catch it, Loop 3's Code Fix is expected to restore the Mobile rule with a one-block patch.

### Acceptance criteria

1. **Age field required**
   * **Given** the Practice Form
   * **When** the user leaves Age blank
   * **Then** an inline "Must be 18 or older" error appears and Submit does not open the modal.

2. **Age under 18 blocks submission**
   * **Given** the user enters an Age below 18
   * **When** they click Submit
   * **Then** the same "Must be 18 or older" error appears and the modal does not open.

3. **Age ≥ 18 allows submission**
   * **Given** all required fields filled and Age ≥ 18
   * **When** the user clicks Submit
   * **Then** the confirmation modal opens with an Age row showing the entered value.

### Regression guardrails Loop 2 is expected to re-assert

* AGT-2 AC #2 — Mobile-required validation must still reject empty Mobile. **This is the regression Bug B will break.**
