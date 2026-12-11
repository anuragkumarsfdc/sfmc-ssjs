# Insert, retrieve, update, and delete Employee Data Extension records

This project demonstrates how to insert, retrieve, update, and delete records in the `Employee_DE` Data Extension using Salesforce Marketing Cloud Server-Side JavaScript (SSJS) on a CloudPage. The insert example uses `Rows.Add`; the retrieve, update, and delete examples use the `EmpId` primary key to target one employee. Examples that write rows populate the required `Status` field with `Active` or `Inactive`.

## Prerequisites

Create the `Employee_DE` Standard Data Extension in the same Marketing Cloud Business Unit where you will run these examples. The External Key must be `Employee_DE` unless you update the key passed to `DataExtension.Init()` in each script. The fields must match the [Employee DE schema](../employee-de-insert/README.md#1-create-the-data-extension), with `EmpId` configured as the primary key and required `Status` populated as `Active` or `Inactive`.

## Run an example

1. In Marketing Cloud, create or open a CloudPage.
2. Copy one of the `.ssjs` examples below into an HTML content block or the page HTML, retaining the `<script runat="server">` tags.
3. For insert, choose a new unique `EmpId`; for retrieve, update, or delete, set the `EmpId` to an existing employee record. For update, edit the new values in the script, including `Location` and `Status`.
4. Publish the page and open its URL once. Review the result on the page and verify the row in **Contact Builder > Data Extensions > Employee_DE > Records**.
5. For delete, verify that the example `EmpId` is the intended test record before publishing or opening the page; deletion removes that row.

### Insert a record

[`insert-employee.ssjs`](insert-employee.ssjs) inserts one employee row using `Rows.Add`. Set a new, unique `EmpId`, and provide the required `EmpName` and `Status` values. See the [Employee DE schema and field sizes](../employee-de-insert/README.md#fields).

### Retrieve a record

[`retrieve-employee.ssjs`](retrieve-employee.ssjs) looks up a single record by `EmpId` with `Rows.Lookup`. It demonstrates accessing the returned field values, while only displaying a generic success message on the page.

### Update a record

[`update-employee.ssjs`](update-employee.ssjs) first checks that the target `EmpId` exists, then updates the selected fields (including `Location` and `Status`) using `Rows.Update`. `EmpId` is the key used to target the row and is not changed by this example.

### Delete a record

[`delete-employee.ssjs`](delete-employee.ssjs) checks that the target `EmpId` exists, then removes that row using `Rows.Remove`. It is a permanent row deletion from the Data Extension; use a test record when learning.

## SSJS error handling

See [error-handling.md](error-handling.md) for what `try`, `catch`, and `finally` do, what to validate before a Data Extension operation, and how to report errors without exposing internal details on a public CloudPage.

## Important notes

- These are learning examples with hard-coded placeholder values, not production forms or APIs. Do not copy employee data into a public page or accept an unvalidated `EmpId` from a query string or form.
- `EmpId` must match the Data Extension field name and be unique. Every inserted row must also have a valid `Status` (`Active` or `Inactive`). Check the DE's External Key and Business Unit if the lookup fails.
- `Rows.Lookup` is used here for a single key-based lookup rather than retrieving the entire Data Extension.
- Catch blocks return a safe generic page message. For production diagnostics, use your organization's approved, access-controlled logging approach; do not print raw exception details or personal data to a public response.
