# sfmc-ssjs

Salesforce Marketing Cloud SSJS examples.

All Employee DE examples use the same schema: `EmpId`, `EmpName`, `EmailAddress`, `Department`, `JobTitle`, `HireDate`, `Location`, and `Status`. `EmpId` is the primary key; `Status` is required and uses `Active` or `Inactive`. See the [complete field definitions and sizes](employee-de-schema.md#fields).

## Projects

- [Insert data into an Employee Data Extension](employee-de-crud/README.md#insert-a-record)
- [Employee Data Extension schema and setup](employee-de-schema.md#1-create-the-employee-data-extension)
- [Retrieve, update, and delete Employee Data Extension records](employee-de-crud/README.md)
- [Find employees hired in the last 30 days](employee-de-last-30-days/README.md)
- [Retrieve an employee and send a personalized email](employee-retrieve-personalized-email/README.md)
- [Responsive CloudPage to search employees by EmpId](employee-cloudpage-search/README.md)
- [Upsert an employee using EmpId as the primary key](employee-de-upsert/README.md)
- [Call an external employee API and store its response in a Data Extension](employee-api-to-de/README.md)
- [Delete inactive employees from a Data Extension](employee-de-delete-inactive/README.md)
- [Beyond 2,000: paginate Employee DE results with SSJS](employee-de-paginated-retrieval/README.md)
