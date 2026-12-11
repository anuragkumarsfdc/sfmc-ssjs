# Call an external employee API and store the response in a Data Extension

This CloudPage-ready SSJS example makes an HTTPS GET request to a public mock employee endpoint, validates the HTTP response and required values, maps the JSON response to `Employee_DE` fields, then inserts or updates the row using `EmpId` as the match key.

The sample endpoint is `https://dummyjson.com/users/1`. It returns mock user data for demonstration; it is not a production employee system. Replace the endpoint and mapping with an approved API before integrating real data.

## Prerequisites

1. Create a Data Extension named `Employee_DE` in the same Marketing Cloud Business Unit as the CloudPage. The sample also uses `Employee_DE` as the External Key for consistency with the other projects.
2. Configure `EmpId` as the Text (20) primary key. Required fields in the shared schema are `EmpId`, `EmpName`, and `Status`; the script also writes `EmailAddress`, `Department`, `JobTitle`, and `Location`.
3. Review the [complete Employee DE field schema and sizes](../employee-de-insert/README.md#fields). This script does not write `HireDate` because the sample API response has no hire-date value; an existing HireDate is left unchanged, and a new row has it blank.
4. Ensure your Marketing Cloud account can make HTTPS requests to the approved API host and that the API owner permits the request. Some environments require the destination to be allowlisted.

## Add the code to a CloudPage

1. Open [`fetch-and-upsert-employee.ssjs`](fetch-and-upsert-employee.ssjs).
2. Create or edit a CloudPage in the same Business Unit as the Data Extension.
3. Paste the complete file into an HTML content block or the page HTML, retaining `<script runat="server">` tags.
4. Verify the fixed API URL, `employeeDEName` (the Data Extension's name), response-to-field mapping, and field size checks before running it. `Platform.Function.UpsertData()` uses the Data Extension name, not its External Key.
5. Publish and open the CloudPage once. The sample fetches one mock user and upserts that record.
6. Verify the row under **Contact Builder > Data Extensions > Employee_DE > Records**. The sample prefixes source IDs with `API-`, so user ID `1` maps to `EmpId` `API-1` and does not collide with the `EMP-1001` example. The mock API does not provide employment status, so the example uses `Active` as a demo default; map a real system's authoritative status in production.

## Mapping and upsert behavior

| API response | `Employee_DE` field | Handling |
| --- | --- | --- |
| `id` | `EmpId` | Prefix with `API-`; match key and primary key. |
| `firstName` + `lastName` | `EmpName` | Joined with a space; required. |
| `email` | `EmailAddress` | Stored as the work email value. |
| `company.department` | `Department` | Empty string if absent. |
| `company.title` | `JobTitle` | Empty string if absent. |
| `address.city` | `Location` | City from the mock user address. |
| No employment status in mock response | `Status` | Demo default `Active`; replace it with the authoritative source value in production. |
| No source field | `HireDate` | Not included in the upsert; an existing value is retained. |

`Platform.Function.UpsertData()` matches by `EmpId`. If the key exists, the mapped non-key values are updated; otherwise, a new row is inserted. Fields not included in the update arrays are not changed. The script confirms success only when one row is reported as affected.

## Error handling

A `try/catch` covers the HTTP call, JSON parsing, field validation, and DE upsert. The script checks for a successful 2xx HTTP status, verifies the response contains an ID and employee name, checks mapped field lengths against the DE schema, and validates the upsert result. The CloudPage shows a generic error message and does not expose raw API response content, exception text, or employee data.

## Authentication and production use

The mock endpoint does not require authentication. For a real API, add the authorization header required by its owner, for example `request.setHeader("Authorization", "Bearer " + token)`. Do not commit credentials to this repository or hard-code them in a publicly viewable CloudPage. Obtain secrets through an approved protected configuration/credential approach available in your Marketing Cloud setup, and rotate exposed keys immediately.

Use a fixed, trusted endpoint rather than accepting a URL from a query parameter or form. Confirm the API's data-use permissions, consent, retention, privacy, rate limits, and error/retry requirements. A CloudPage request runs this integration again each time it is opened; restrict access, avoid exposing personal data, and use Automation Studio or another governed integration pattern for scheduled or bulk synchronization.
