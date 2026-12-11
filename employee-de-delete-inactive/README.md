# Delete inactive employees from an Employee Data Extension

This CloudPage-ready SSJS example finds and deletes employee rows whose `Status` is exactly `Inactive` from `Employee_DE`. It uses a fixed filter rather than accepting a status or Data Extension name from a visitor, includes `try/catch` error handling, and starts in dry-run mode so you can review the matching-record preview before enabling deletion.

> **Destructive operation:** This permanently deletes matching rows from the Data Extension. Test in a non-production Business Unit, review the target records, and confirm any retention or audit requirements before enabling the delete step. Do not publish an executable cleanup page publicly.

## Prerequisites

- `Employee_DE` must exist in the same Marketing Cloud Business Unit as the CloudPage. The sample passes the Data Extension **Name** to `Platform.Function.DeleteData()`.
- The DE must include the shared [Employee DE schema and field sizes](../employee-de-insert/README.md#fields), especially `Status` as Text (20) with values `Active` or `Inactive`.
- Existing rows must have the exact `Inactive` value to match. Text values such as `inactive`, `Inactive `, or blank are not normalized by this example.
- If adding `Status` to a populated DE, follow the backfill instructions in the schema guide before relying on it as a filter.

## Install and test

1. Open [`delete-inactive-employees.ssjs`](delete-inactive-employees.ssjs).
2. Create or edit a CloudPage in the same Business Unit as `Employee_DE`.
3. Paste the complete file into the page HTML or an HTML content block, including `<script runat="server">`.
4. Leave `executeDelete` set to `false` and publish only to a restricted test environment.
5. Open the page once. The dry run displays how many matching rows were returned for preview and confirms that no rows were deleted.
6. Verify the inactive records using **Contact Builder > Data Extensions > Employee_DE > Records** or an approved filtered Query Activity. Review the `Rows.Retrieve()` limit note below.
7. Only after confirming the target DE and matching data, set `executeDelete` to `true`, republish, and run once. The response displays the number of rows reported deleted.
8. Set `executeDelete` back to `false` or remove the test page after the approved cleanup.

## How it works

- `Platform.Load("Core", "1.1.1")` loads the SSJS Core library.
- `DataExtension.Init("Employee_DE")` initializes the DE by its External Key for the preview lookup.
- `Rows.Retrieve()` filters preview rows to `Status = Inactive`.
- `executeDelete` is an explicit safety gate. With its default value `false`, the script does not invoke deletion.
- When enabled, `Platform.Function.DeleteData("Employee_DE", ["Status"], ["Inactive"])` deletes rows from the DE whose `Status` equals `Inactive`. The arrays pair match-column names with their match values.
- The `try/catch` handles platform/configuration errors without showing raw exception details.

## Important limits and safety

- SSJS `Rows.Retrieve()` returns at most 2,500 rows per call. The dry-run count is therefore a preview count, not necessarily the total number that the delete filter will match. For larger Data Extensions, use an approved Query Activity or another governed method to review the full target set before enabling deletion.
- The delete operation is not reversible through this script. Export or otherwise preserve records if required by your retention policy.
- This is a fixed, educational example, not an authenticated admin tool. Do not accept the DE name or filter value from URL/form input, do not expose the executable page to the public, and use appropriate access restrictions.
- The script handles only the exact value `Inactive`; it does not delete `Active` rows or rows with missing statuses.
