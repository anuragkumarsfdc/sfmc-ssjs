# Beyond 2,000: paginate Employee Data Extension results with SSJS

This CloudPage-ready example uses `WSProxy` to retrieve more than 2,000 rows from `Employee_DE` in API result pages. It follows each response's `HasMoreRows` flag and `RequestID`, processes every returned row, counts the total, and displays only a small preview so the CloudPage does not build a huge response or keep every row in memory.

## Why pagination is needed

SSJS `Rows.Retrieve()` returns at most 2,500 rows per call. It cannot by itself return an entire Data Extension with more matching records. `WSProxy.retrieve()` also returns a page of results; when additional rows remain, the response sets `HasMoreRows` and provides a `RequestID`. Call `WSProxy.getNextBatch()` with the same object type and that request ID to fetch the next page. Repeat until `HasMoreRows` is false.

The example uses a smaller page size of 2,000. That stays below the platform's per-page maximum and demonstrates that this pattern retrieves all rows across multiple pages, not just the first 2,000.

## Prerequisites

- `Employee_DE` exists in the same Marketing Cloud Business Unit as the CloudPage.
- Its External Key is `Employee_DE` unless you change the value in `objectType`.
- The DE follows the shared [Employee DE schema and field sizes](../employee-de-insert/README.md#fields). The example requests all eight fields: `EmpId`, `EmpName`, `EmailAddress`, `Department`, `JobTitle`, `HireDate`, `Location`, and `Status`.
- The account and execution context allow SSJS `WSProxy` calls.

## Add and run the CloudPage

1. Open [`retrieve-employees-paginated.ssjs`](retrieve-employees-paginated.ssjs).
2. Create or edit a CloudPage in the same Business Unit as `Employee_DE`.
3. Paste the complete file into the page HTML or an HTML content block, including `<script runat="server">`.
4. Confirm the Data Extension External Key and requested field names match your DE.
5. Publish the page and open it once. It reports the number of records processed and shows at most 25 preview rows.
6. To test pagination, use a DE containing more than 2,000 rows and verify the total against an independent count for the same Business Unit and data snapshot.

## How pagination works

1. `WSProxy.retrieve(objectType, columns)` requests the first page of DE objects. `DataExtensionObject[Employee_DE]` uses the DE's External Key.
2. Each DE result stores requested field/value pairs in its `Properties` array. The script maps those pairs into an employee object and processes each row as it arrives.
3. `HasMoreRows` indicates whether another page exists. When true, `getNextBatch(objectType, RequestID)` requests the continuation page for the same retrieve operation.
4. The loop continues until a response reports `HasMoreRows` as false. It checks `Status` and the continuation response so API failures are not presented as a successful partial result.
5. The script increments a total for every returned employee but keeps only the first 25 rows for display. Replace the sample per-row processing section with your approved processing logic if you need to store or transform every record.

The `RequestID` belongs to the current retrieve operation. Pass the `RequestID` returned by each page to `getNextBatch`; do not start a new `retrieve` for every page or reuse a request ID from another run.

## Error handling and limitations

- The complete retrieve-and-process loop is inside `try/catch`. An API error, invalid DE key or field, or missing continuation response stops processing and displays a generic error instead of showing internal details.
- A long-running CloudPage request is not an appropriate way to export or process arbitrarily large Data Extensions. For very large volumes, recurring synchronization, or work that may exceed CloudPage execution limits, use Automation Studio Query Activities, data extracts, or another governed batch-integration pattern.
- The displayed preview is limited to 25 rows, but `Total records processed` covers every page successfully retrieved in that run.
- This page reads employee data and can expose it to anyone who can access the CloudPage. Do not publish it publicly with real personal data; apply appropriate access controls and data-retention policies.
