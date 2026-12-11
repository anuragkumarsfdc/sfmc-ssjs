<script runat="server">
Platform.Load("Core", "1.1.1");

try {
    var employeeDE = DataExtension.Init("Employee_DE");
    var employeeId = "EMP-1001";
    var employees = employeeDE.Rows.Lookup("EmpId", employeeId);

    if (!employees || employees.length === 0) {
        Platform.Response.Write("No employee record found for the supplied EmpId; nothing was updated.");
    } else {
        employeeDE.Rows.Update(
            {
                EmpName: "Alex Morgan",
                EmailAddress: "alex.morgan@example.com",
                Department: "Customer Marketing",
                JobTitle: "Senior Marketing Specialist",
                HireDate: "2025-01-15",
                Location: "Seattle, WA",
                Status: "Active"
            },
            { EmpId: employeeId }
        );

        Platform.Response.Write("Employee record updated successfully.");
    }
} catch (e) {
    Platform.Response.Write("Unable to update the employee record. Check the Data Extension configuration and try again.");
}
</script>
