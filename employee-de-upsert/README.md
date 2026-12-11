# Upsert an employee using EmpId as the primary key

This CloudPage-ready SSJS example inserts an employee row into `Employee_DE` when its `EmpId` does not exist, or updates the matching row when that `EmpId` already exists. `EmpId` is used as the upsert match key and must also be configured as the Data Extension's primary key.

## Data Extension setup

Create a Standard Data Extension in the same Marketing Cloud Business Unit as the CloudPage:

- **Name:** `Employee_DE`
- **External Key:** `Employee_DE`
- **Sendable:** No for this learning example
- **Primary key:** `EmpId` (Text, 20 characters)

The example writes all eight fields below. Field names and types must match your Data Extension exactly. See the [Employee DE schema and detailed field sizes](../employee-de-insert/README.md#fields) for additional setup notes.

| Field | Type | Example |
| --- | --- | --- |
| `EmpId` | Text (20), primary key | `EMP-1001` |
| `EmpName` | Text (100) | `Alex Morgan` |
| `EmailAddress` | EmailAddress | `alex.morgan@example.com` |
| `Department` | Text (50) | `Marketing` |
| `JobTitle` | Text (100) | `Marketing Specialist` |
| `HireDate` | Date | `2025-01-15` |
| `Location` | Text (100) | `Seattle, WA` |
| `Status` | Text (20), required; `Active` or `Inactive` | `Active` |

## Run the example

1. Copy [`upsert-employee.ssjs`](upsert-employee.ssjs) into an HTML content block or the HTML of a CloudPage, including the `<script runat="server">` tags.
2. Confirm `employeeDEName` matches the Data Extension **Name**. `Platform.Function.UpsertData()` takes the DE name; the sample's name and External Key are both `Employee_DE`.
3. Set the sample employee values to the data you intend to write. Keep `EmpId` unique to the employee; reuse that same ID on later runs to update the same row.
4. Publish and open the CloudPage. The page reports that one row was inserted or updated if the upsert completed.
5. Verify the row under **Contact Builder > Data Extensions > Employee_DE > Records**.

## How the upsert works

`Platform.Function.UpsertData()` receives:

1. The Data Extension **Name** (not the External Key).
2. The match-column array `['EmpId']`.
3. The match-value array containing the employee's `EmpId`.
4. The columns to insert/update, excluding the match key.
5. The corresponding values for those columns.

If the `EmpId` exists, the provided non-key fields are updated. If it does not exist, Marketing Cloud inserts a row using the key and supplied fields. In this example, all non-key employee fields, including `Location` and `Status`, are written on each run, so a later run can replace their previous values. The code checks the returned affected-row count and catches thrown errors with a generic page message.

## Important notes

- The key must be unique and configured as the DE primary key. A typo, mismatched data type, or missing field can cause the operation to fail.
- The example uses hard-coded sample data and is intended for learning. Change the values before testing; do not put real employee information on a publicly accessible CloudPage.
- If you accept values from a form or URL, validate them server-side, apply authorization, and avoid returning raw exception details. This example does not implement authentication or authorization.
