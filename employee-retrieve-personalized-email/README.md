# Retrieve an employee and send a personalized email

This example looks up one employee in the `Employee_DE` Data Extension by `EmpId`, then submits a personalized message through a configured Marketing Cloud Triggered Send using SSJS. It includes `try/catch` error handling and checks common no-send conditions before calling the send API.

> **Sending warning:** Opening the published CloudPage can send a real email. Keep the employee ID fixed while testing, use a test recipient and a test Triggered Send Definition, and restrict access to the page. Do not expose this page publicly or let visitors supply arbitrary employee IDs. Reopening or refreshing the page can submit another send.

## Prerequisites

1. Create `Employee_DE` in the same Business Unit where the CloudPage and Triggered Send are configured. Its External Key must be `Employee_DE`, unless the code is changed.
2. The DE must match the full Employee DE schema, including `Location` (Text, 100 characters) and required `Status` (Text, 20 characters; `Active` or `Inactive`). See the [Employee DE schema and field sizes](../employee-de-insert/README.md#fields). The lookup uses `EmpId`; the recipient address comes from `EmailAddress`.
3. Create and activate a Triggered Send Definition in Marketing Cloud. Configure it to use the intended email, send classification, and an appropriate sendable audience/list or sendable Data Extension, with subscriber identity configured for your account. Copy its **External Key** into `triggeredSendExternalKey` in the script.
4. Ensure the email supports the personalization attributes sent by the code. The example passes `EmpId`, `EmpName`, `Department`, `HireDate`, `Location`, and `Status`; use matching attribute names in the Triggered Send audience and email. In an AMPscript email, for example, use `%%EmpName%%` and `%%Department%%` where those values should appear.
5. Confirm the recipient is eligible to receive the send and that your organization's consent, suppression, subscription, and privacy rules are satisfied.

The `Employee_DE` lookup DE from the earlier project is non-sendable. It is used here only to find the employee and values. The Triggered Send Definition must have its own valid send configuration; do not assume that the lookup DE itself is a sendable audience.

## Configure and run

1. Open [`retrieve-and-send-employee.ssjs`](retrieve-and-send-employee.ssjs).
2. Replace `REPLACE_WITH_ACTIVE_TRIGGERED_SEND_EXTERNAL_KEY` with the External Key of your active Triggered Send Definition.
3. Set `employeeId` to one test `EmpId` present in `Employee_DE`. The example deliberately does not read an ID from a URL or form.
4. In a restricted CloudPage in the same Business Unit, paste the complete code including `<script runat="server">` into an HTML content block or the page HTML.
5. Test first with an internal test recipient and a test email/definition, then publish only within an appropriately restricted environment.
6. Open the CloudPage once. It reports whether the record was missing, had no email, the triggered-send request was accepted, or an error occurred.

## How the SSJS works

- `Platform.Load("Core", "1.1.1")` loads the Marketing Cloud SSJS Core library.
- `DataExtension.Init("Employee_DE")` initializes the lookup Data Extension by External Key.
- `Rows.Lookup("EmpId", employeeId)` retrieves matching records using the primary key. The code stops when there is no match or the email address is blank.
- `TriggeredSend.Init(triggeredSendExternalKey)` initializes the configured Triggered Send Definition.
- `TriggeredSend.Send(emailAddress, attributes, subscriberKey)` submits the message request. The attributes object contains personalization data from the retrieved employee. `EmpId` is supplied as the subscriber key in this sample; adjust it if your Marketing Cloud subscriber identity uses a different key.
- The code treats the documented `"OK"` result as request acceptance. This does **not** prove that the email was delivered or opened; check Triggered Send tracking and account logs for final outcomes.
- `try/catch` handles thrown errors and shows a generic response instead of exposing exception details or employee data to the page visitor. A non-`OK` return is treated as a failed request.

## Error handling and operational notes

- A missing employee and a missing email are expected conditions, so the script checks and reports them separately rather than relying on exceptions.
- Exceptions can indicate an invalid DE key, an unavailable or inactive Triggered Send Definition, invalid field/attribute configuration, or a platform error. The catch message is intentionally generic. Use an approved, access-controlled logging mechanism for diagnostics; never write raw exception text or employee data to a public page.
- A request accepted by the Triggered Send API is not the same as delivery. Check the send's tracking, subscriber status, suppressions, and account configuration.
- This page is not an authenticated application or a bulk-send mechanism. Do not loop through the entire Employee DE or accept untrusted recipient data from query parameters. For bulk or scheduled sends, use an appropriate Journey Builder, Automation Studio, or governed send workflow.
