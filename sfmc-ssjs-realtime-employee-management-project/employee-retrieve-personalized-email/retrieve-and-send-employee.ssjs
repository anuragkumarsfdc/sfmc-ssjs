<script runat="server">
try {
    Platform.Load("Core", "1.1.1");

    var employeeDEExternalKey = "Employee_DE";
    var triggeredSendExternalKey = "REPLACE_WITH_ACTIVE_TRIGGERED_SEND_EXTERNAL_KEY";
    var employeeId = "EMP-1001";

    var employeeDE = DataExtension.Init(employeeDEExternalKey);
    var employees = employeeDE.Rows.Lookup("EmpId", employeeId);

    if (!employees || employees.length === 0) {
        Platform.Response.Write("No employee record was found for the configured EmpId.");
    } else {
        var employee = employees[0];

        if (!employee.EmailAddress) {
            Platform.Response.Write("The employee record does not have an email address; no email was sent.");
        } else {
            var triggeredSend = TriggeredSend.Init(triggeredSendExternalKey);
            var sendAttributes = {
                EmpId: employee.EmpId,
                EmpName: employee.EmpName,
                Department: employee.Department,
                HireDate: employee.HireDate,
                Location: employee.Location,
                Status: employee.Status
            };

            var sendStatus = triggeredSend.Send(
                employee.EmailAddress,
                sendAttributes,
                employee.EmpId
            );

            if (sendStatus === "OK") {
                Platform.Response.Write("The personalized email request was accepted by the Triggered Send.");
            } else {
                throw new Error("Triggered Send did not accept the email request.");
            }
        }
    }
} catch (e) {
    Platform.Response.Write("Unable to retrieve the employee or submit the email. Check the Data Extension and Triggered Send configuration.");
}
</script>
