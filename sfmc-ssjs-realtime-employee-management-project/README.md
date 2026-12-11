# SFMC SSJS Real-Time Employee Management Project

A collection of Salesforce Marketing Cloud SSJS learning examples centered on the shared `Employee_DE` Data Extension. The projects cover employee record operations, CloudPage search, API integration, triggered email, and paginated retrieval.

> These are separate examples, not a production-ready employee application. CloudPages may be publicly accessible unless restricted. Review the security, privacy, authorization, and operational notes in each guide before using real employee data.

## Shared Employee DE schema

All examples use the same eight fields: `EmpId`, `EmpName`, `EmailAddress`, `Department`, `JobTitle`, `HireDate`, `Location`, and `Status`. `EmpId` is the primary key. `Status` is required and should be `Active` or `Inactive`.

See the [Employee DE schema, field sizes, and setup instructions](employee-de-schema.md).

## Examples

- [Insert, retrieve, update, and delete Employee DE records](employee-de-crud/README.md)
- [Upsert an employee using EmpId as the primary key](employee-de-upsert/README.md)
- [Delete inactive employees from a Data Extension](employee-de-delete-inactive/README.md)
- [Find employees hired in the last 30 days](employee-de-last-30-days/README.md)
- [Search employees by EmpId using a responsive CloudPage](employee-cloudpage-search/README.md)
- [Retrieve an employee and send a personalized email](employee-retrieve-personalized-email/README.md)
- [Call an external employee API and store its response in a Data Extension](employee-api-to-de/README.md)
- [Beyond 2,000: paginate Employee DE results with SSJS](employee-de-paginated-retrieval/README.md)
