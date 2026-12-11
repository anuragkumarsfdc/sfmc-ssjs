<script runat="server">
Platform.Load("Core", "1.1.1");

var employeeDE = DataExtension.Init("Employee_DE");

var employee = {
    EmpId: "EMP-1001",
    EmpName: "Alex Morgan",
    EmailAddress: "alex.morgan@example.com",
    Department: "Marketing",
    JobTitle: "Marketing Specialist",
    HireDate: "2025-01-15",
    Location: "Seattle, WA",
    Status: "Active"
};

employeeDE.Rows.Add(employee);
Platform.Response.Write("Employee row inserted successfully.");
</script>
