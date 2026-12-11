# Insert data into an Employee Data Extension

Create an Employee Data Extension in Salesforce Marketing Cloud and insert one employee row with Server-Side JavaScript (SSJS) on a CloudPage.

## 1. Create the Data Extension

In Marketing Cloud Engagement, open **Contact Builder > Data Extensions**, choose **Create**, and create a **Standard Data Extension** with these settings:

- **Name:** `Employee_DE`
- **External Key:** `Employee_DE` (the code uses this value; keep the key exact or update the code)
- **Sendable:** No (this example stores employee data and does not send email)

Create these six fields:

| Field | Data type | Length | Primary key | Required |
| --- | --- | ---: | :---: | :---: |
| `EmpId` | Text | 20 | Yes | Yes |
| `EmpName` | Text | 100 | No | Yes |
| `EmailAddress` | EmailAddress | 254 | No | No |
| `Department` | Text | 50 | No | No |
| `JobTitle` | Text | 100 | No | No |
| `HireDate` | Date | — | No | No |

`EmpId` is the sole primary key, so every inserted row must have a unique value. The field names and types must match the object properties in the SSJS.

## 2. Add the SSJS to a CloudPage

Create or edit a CloudPage and paste the contents of [`insert-employee.ssjs`](insert-employee.ssjs) into an **HTML** content block (or the page's HTML) exactly as shown, including the `<script runat="server">` tags.

If you use a different External Key, replace `Employee_DE` in `DataExtension.Init()` with that key. Set the example fields to the employee data you want to add. In particular, change `EmpId` before each test run to avoid a primary-key collision.

## 3. Publish and test

Publish the CloudPage and open its URL once. If the insert succeeds, the page displays a confirmation. The SSJS runtime raises an error if the Data Extension cannot be found, a field does not match, or the primary key already exists. Verify the inserted row under **Contact Builder > Data Extensions > Employee_DE > Records**.

Run the page only in the Business Unit where the Data Extension is available. The sample contains placeholder employee details; replace them with authorized data and do not expose personal data in a publicly accessible CloudPage.
