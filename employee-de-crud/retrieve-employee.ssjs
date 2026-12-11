<script runat="server">
Platform.Load("Core", "1.1.1");

try {
    var employeeDE = DataExtension.Init("Employee_DE");
    var employeeId = "EMP-1001";
    var employees = employeeDE.Rows.Lookup("EmpId", employeeId);

    if (!employees || employees.length === 0) {
        Platform.Response.Write("No employee record found for the supplied EmpId.");
    } else {
        var employee = employees[0];

        // The returned object also includes employee.Location and employee.Status alongside the other DE fields.
        Platform.Response.Write("Employee record retrieved successfully.");
    }
} catch (e) {
    Platform.Response.Write("Unable to retrieve the employee record. Check the Data Extension configuration and try again.");
}
</script>
