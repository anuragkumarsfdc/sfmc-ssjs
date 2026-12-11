# Insert data into an Employee Data Extension

This project walks through creating an Employee Data Extension (DE) and inserting one sample employee row with Salesforce Marketing Cloud Server-Side JavaScript (SSJS) on a CloudPage.

## 1. Create the Employee Data Extension

In Marketing Cloud Engagement, open **Contact Builder > Data Extensions**, choose **Create**, and create a **Standard Data Extension** with the following settings:

| Setting | Value | Description |
| --- | --- | --- |
| Name | `Employee_DE` | Friendly name shown in Marketing Cloud. |
| External Key | `Employee_DE` | Unique identifier used by `DataExtension.Init()` in the SSJS. If you choose another key, update the code to match. |
| Sendable | No | This example stores employee records and does not send messages. Do not configure a send relationship unless your use case requires it. |
| Retention | No retention policy | Keeps the sample record until it is manually deleted or a retention policy is configured. Follow your organization's employee-data retention requirements. |

### Fields

Create these eight fields exactly as named below. SSJS object property names must match the DE field names, including spelling and capitalization.

| Field | Data type | Size / format | Primary key | Required | Purpose |
| --- | --- | --- | :---: | :---: | --- |
| `EmpId` | Text | 20 characters | Yes | Yes | Stable employee identifier. Must be unique for every row and is the DE's sole primary key. |
| `EmpName` | Text | 100 characters | No | Yes | Employee's display name. |
| `EmailAddress` | EmailAddress | Up to 254 characters; the EmailAddress type may not expose a configurable length in the DE editor | No | No | Work email address. Leave blank or provide a valid email address. |
| `Department` | Text | 50 characters | No | No | Department or team name. |
| `JobTitle` | Text | 100 characters | No | No | Employee's job title. |
| `HireDate` | Date | Date value, no text length | No | No | Employee's hire date. Provide a value compatible with the DE Date field. |
| `Location` | Text | 100 characters | No | No | Employee's work location, such as city and state. |
| `Status` | Text | 20 characters | No | Yes | Employment status. Use `Active` or `Inactive`; this is a Text field, so validate allowed values in any input workflow. |

**Required** means the field must have a value when inserting a row. A primary-key field must be unique and cannot be empty. For the sample row, `EmpId`, `EmpName`, and `Status` are populated; `EmailAddress`, `Department`, `JobTitle`, `HireDate`, and `Location` are optional in this schema. If the Marketing Cloud UI presents different constraints for the selected field type, follow the UI and keep the code's values compatible with the resulting schema.

### Add the fields to an existing Employee_DE

If `Employee_DE` already exists with the original six-field schema, do not recreate it. Add `Location` as Text (100 characters), optional. Add `Status` as Text (20 characters); for an existing populated DE, add it as optional first, backfill every row with `Active` or `Inactive`, and make it required only after the rows are populated if your account allows changing the constraint. For a new DE, create `Status` as required from the start. All examples that write rows now provide a valid status.

## 2. Add the SSJS to a CloudPage

Create or edit a CloudPage and paste the contents of [`insert-employee.ssjs`](../employee-de-crud/insert-employee.ssjs) into an **HTML** content block (or the page's HTML) exactly as shown, including the `<script runat="server">` tags. This is server-side JavaScript, executed by Marketing Cloud when the page is requested; it is not browser-side JavaScript.

Before testing, make sure that:

- The DE exists in the same Business Unit where the CloudPage runs.
- The DE External Key is `Employee_DE`, or the value in `DataExtension.Init()` has been changed to your key.
- All eight field names and field types match the table above. Since `Status` is required, provide `Active` or `Inactive` on every inserted row.
- `EmpId` is changed to a unique value for each insert. Running this example again with the same primary key will not create a second row and may raise an error.

## 3. SSJS code walkthrough

The complete code is in [`insert-employee.ssjs`](../employee-de-crud/insert-employee.ssjs). Its statements work as follows:

1. `<script runat="server">` marks the block as server-side JavaScript for Marketing Cloud.
2. `Platform.Load("Core", "1.1.1");` loads the Marketing Cloud SSJS Core library used by the Data Extension functions.
3. `DataExtension.Init("Employee_DE")` initializes access to the Data Extension by its External Key and returns an object used for row operations.
4. The `employee` object holds one row to insert. Each property (`EmpId`, `EmpName`, `EmailAddress`, `Department`, `JobTitle`, `HireDate`, `Location`, `Status`) maps to a field in the DE. Update these sample values as needed, and keep each value within the field's type and size constraints.
5. `employeeDE.Rows.Add(employee);` adds the object as a new row. The primary key must not already exist. This is an insert, not an update or upsert.
6. `Platform.Response.Write(...)` writes a confirmation to the CloudPage after the call completes without throwing an error.
7. `</script>` closes the server-side block.

The sample values are `EMP-1001`, `Alex Morgan`, `alex.morgan@example.com`, `Marketing`, `Marketing Specialist`, `2025-01-15`, `Seattle, WA`, and `Active`. Replace them with authorized test data before use. `example.com` is a reserved example domain, not a real employee address.

## 4. Publish and verify

1. Save and publish the CloudPage.
2. Open its published URL once to execute the insert.
3. A successful call displays `Employee row inserted successfully.`
4. Verify the row under **Contact Builder > Data Extensions > Employee_DE > Records**.
5. For another test, use a different `EmpId` or delete the test row first.

## Troubleshooting

- **DE not found:** Confirm the External Key in `DataExtension.Init()` and the Business Unit context.
- **Insert fails:** Verify that every property name exactly matches the corresponding field, values fit the configured field types and lengths, required values are present, and `EmpId` is unique.
- **Page does not show confirmation:** The insert may have thrown an exception before `Platform.Response.Write()`. Check the DE configuration and use an approved, access-controlled diagnostic approach in your environment; do not expose raw exception details on a public page.

This sample is a learning example with hard-coded values. Do not expose employee data or an unrestricted insert operation through a publicly accessible CloudPage. If you adapt it to accept form or URL input, validate it server-side and implement appropriate authorization and abuse prevention. Follow your organization's privacy, access, and retention requirements.