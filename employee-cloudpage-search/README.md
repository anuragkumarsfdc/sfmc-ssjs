# Responsive CloudPage: search employee by EmpId

This project provides a complete, self-contained Marketing Cloud CloudPage using SSJS and HTML/CSS. A visitor enters an exact `EmpId`; the server validates it, looks up the row in `Employee_DE`, and displays the employee fields in a responsive card layout. The page uses a navy/teal color palette, adapts to mobile screens, and handles errors with a generic `try/catch` response.

## Requirements

- A Standard Data Extension in the same Marketing Cloud Business Unit as the CloudPage.
- Data Extension External Key: `Employee_DE` (or change `DataExtension.Init()` in the script).
- A Text `EmpId` field, up to 20 characters, configured as the primary key.
- The fields used for display: `EmpName`, `EmailAddress`, `Department`, `JobTitle`, `HireDate`, `Location`, and `Status`. See the [complete Employee DE schema and field sizes](../employee-de-insert/README.md#fields).

The page reads one row using the exact primary-key value. It does not retrieve the full Data Extension and does not change any records.

## Deploy to a CloudPage

1. Open [`employee-search-cloudpage.ssjs`](employee-search-cloudpage.ssjs).
2. In Marketing Cloud, create or open a CloudPage in the same Business Unit as `Employee_DE`.
3. Paste the entire file into an HTML content block or the page HTML, including the `<script runat="server">` tags.
4. If the DE External Key differs, replace `Employee_DE` in `DataExtension.Init()`.
5. Save, publish, and open the CloudPage URL. Enter an existing `EmpId` and select **Search employee**.
6. Confirm the result matches the record in **Contact Builder > Data Extensions > Employee_DE > Records**. Test a missing ID and invalid/overlength input as well.

## How it works

1. `Request.GetFormField("EmpId")` reads the submitted form value on the server.
2. SSJS trims whitespace, checks that the ID is not blank, is no longer than 20 characters, and contains no control characters.
3. `DataExtension.Init("Employee_DE")` opens the DE by External Key, and `Rows.Lookup("EmpId", searchId)` looks up the primary-key value.
4. If there is a match, the page displays the returned employee fields. Missing optional fields are shown as **Not provided**.
5. All dynamic text is HTML-encoded before it is inserted into the response, so values from the DE or submitted form are not interpreted as markup.
6. A `try/catch` handles platform/configuration errors and returns a generic message rather than displaying exception details.

## Security and privacy

CloudPages can be publicly accessible unless your account setup restricts them. This page displays employee identifiers, names, email addresses, department, job title, and hire date. Do not publish it for real employee data without an approved access-control design. Use non-sensitive test data while learning, and comply with your organization's privacy and retention requirements. The input checks and HTML encoding do not authenticate the visitor or authorize access to employee records.