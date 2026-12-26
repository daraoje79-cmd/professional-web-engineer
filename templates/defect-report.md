# Defect report

| Field | Value |
|---|---|
| Defect ID | BUG-001 |
| Title | Brief summary |
| Reporter / Date | |
| Environment | Browser and version, OS, device, URL, build or commit |
| Description | Detailed explanation |
| Steps to reproduce | 1. 2. 3. |
| Expected result | Correct behavior |
| Actual result | What happens |
| Severity (impact) | Critical / High / Medium / Low |
| Priority (urgency) | P0 / P1 / P2 / P3 |
| Related requirement or test case | FR-001 / TC-001 |
| Attachments | Screenshot, video, console log, network trace |
| Status | New / Assigned / Open / Fixed / Retest / Verified / Closed / Reopened / Deferred / Rejected |
| Assigned developer | |
| Fix reference | Branch, PR, commit |

## Example: login failure
Title: Login returns 500 for emails containing a plus sign
Steps: open /login, enter `user+tag@example.com` and a valid password, submit
Expected: user is signed in and redirected to /account
Actual: page shows "Something went wrong", server log shows unhandled validation exception
Severity: High. Priority: P1.
