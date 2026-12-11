<script runat="server">
try {
    Platform.Load("Core", "1.1.1");

    var employeeDEExternalKey = "Employee_DE";
    var employee = {
        EmpId: "EMP-1001",
        EmpName: "Alex Morgan",
        EmailAddress: "alex.morgan@example.com",
        Department: "Marketing",
        JobTitle: "Marketing Specialist",
        HireDate: "2025-01-15"
    };

    if (!employee.EmpId || employee.EmpId.length > 20) {
        throw new Error("EmpId is required and must be 20 characters or fewer.");
    }

    if (!employee.EmpName) {
        throw new Error("EmpName is required.");
    }

    var rowsAffected = Platform.Function.UpsertData(
        employeeDEExternalKey,
        ["EmpId"],
        [employee.EmpId],
        ["EmpName", "EmailAddress", "Department", "JobTitle", "HireDate"],
        [employee.EmpName, employee.EmailAddress, employee.Department, employee.JobTitle, employee.HireDate]
    );

    if (Number(rowsAffected) !== 1) {
        throw new Error("The upsert did not affect exactly one row.");
    }

    Platform.Response.Write("Employee upsert completed: one row was inserted or updated.");
} catch (e) {
    Platform.Response.Write("Unable to upsert the employee. Check the Data Extension key, fields, and values, then try again.");
}
</script>
