# Find employees hired in the last 30 days

This example uses Salesforce Marketing Cloud Server-Side JavaScript (SSJS) on a CloudPage to find employee records in `Employee_DE` whose `HireDate` falls within the last 30 calendar days. The cutoff date and today are inclusive, and future hire dates are excluded. The page shows a small result table with employee ID, name, department, hire date, work location, and status.

## Prerequisites

Create `Employee_DE` as a Standard Data Extension in the same Business Unit where the CloudPage will run. Its External Key must be `Employee_DE` unless you change the argument to `DataExtension.Init()` in the script. It must include `EmpId`, `EmpName`, `Department`, `HireDate`, `Location`, and `Status` fields. See the [Employee DE schema and field sizes](../employee-de-insert/README.md#fields) for the complete eight-field setup. `HireDate` must be a Date field.

The DE needs employee rows with populated `HireDate` values to return matches. The selected date window is based on the Marketing Cloud SSJS runtime's current date; it compares calendar dates, not exact times of day.

## Install and run

1. In Marketing Cloud, create or open a CloudPage in the same Business Unit as `Employee_DE`.
2. Copy [`find-recent-hires.ssjs`](find-recent-hires.ssjs) into an HTML content block or the page HTML, retaining the `<script runat="server">` tags.
3. Confirm the Data Extension External Key and the field names match the script.
4. Save and publish the CloudPage, then open its URL to run the lookup.
5. The page displays the matching-record count and, when there are matches, a table of results.

## How the SSJS works

1. Loads the Marketing Cloud Core SSJS library.
2. Gets the current date and calculates the calendar-date cutoff by subtracting 30 days.
3. Initializes the Data Extension using its External Key.
4. Calls `Rows.Retrieve()` with a `greaterThanOrEqual` filter on `HireDate`, so the platform returns records at or after the cutoff rather than retrieving the whole DE.
5. Checks the returned rows against both the cutoff and today's date. This excludes future-dated hires and makes the window explicit.
6. Escapes values before writing them into HTML, then displays `EmpId`, `EmpName`, `Department`, `HireDate`, `Location`, and `Status`.
7. Uses `try/catch` to show a generic message if setup or retrieval fails, without exposing raw exception details to the page visitor.

The date-only window is inclusive: `today - 30 days` through today. Because both endpoints are included, this can cover 31 distinct calendar dates when counting both endpoint dates. If your business definition is an exact rolling 30 x 24-hour period or uses a specific business timezone, adjust the boundary logic to match that requirement.

## Important limitations and privacy

- SSJS `Rows.Retrieve()` returns at most 2,500 rows per call. This example is suitable for a small DE or a DE whose date filter returns fewer than that. If more than 2,500 records may match, use a scalable pattern such as a Query Activity with SQL and a staging/output DE rather than assuming this call returns every row.
- The example outputs employee identifiers and names. Published CloudPages may be publicly reachable. Do not publish this page with real employee data unless access is restricted and approved for your environment. Use test data while learning, and follow company privacy and retention policies.
- This is a read-only example. It does not change or delete any DE records.
- Review the error details through your organization's approved, access-controlled diagnostic process. Do not print raw exceptions or sensitive employee information in public responses or unrestricted logs.
