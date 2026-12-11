# SSJS error handling with try/catch

SSJS can throw an exception when a Data Extension cannot be initialized, a field name or value is invalid, or a row operation fails. Use `try/catch` around operations that can fail so the page can handle an error intentionally instead of returning an uncontrolled failure.

```javascript
try {
    // Validate inputs and perform the operation that may fail.
} catch (e) {
    // Return a safe message and record diagnostic details securely if appropriate.
} finally {
    // Optional cleanup that should happen whether the operation succeeds or fails.
}
```

- **`try`** contains code that may throw an exception. Keep the scope focused enough to identify which operation failed.
- **`catch (e)`** handles a thrown exception. It does not handle ordinary results such as a lookup returning zero rows, so check for missing records separately.
- **`finally`** is optional and runs after `try` or `catch`, whether an exception occurred or not. Use it for cleanup that is actually required; do not use it to hide or override a failure.

## Recommended pattern for CloudPages

1. Validate required inputs and use a known Data Extension External Key.
2. Check normal no-result conditions explicitly, such as a missing `EmpId` record.
3. Catch exceptions and show a brief, generic message to the visitor.
4. Send diagnostic details to an approved, access-controlled server-side log only if your production design supports it. Avoid writing raw exception text, credentials, or employee details to the page or an unrestricted log.
5. Test expected success, missing-record, and failure cases in a non-production Business Unit before publishing.

The examples in this folder intentionally use a fixed sample `EmpId` and generic catch responses. If you adapt them to form input, validate it on the server and do not rely on client-side validation. A catch block is not a substitute for input validation, authorization, or checking whether an operation affected a record.
