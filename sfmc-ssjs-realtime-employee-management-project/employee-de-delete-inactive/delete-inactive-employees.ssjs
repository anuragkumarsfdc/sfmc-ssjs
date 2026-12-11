<script runat="server">
try {
    Platform.Load("Core", "1.1.1");

    var employeeDEExternalKey = "Employee_DE";
    var employeeDEName = "Employee_DE";
    var executeDelete = false;

    var employeeDE = DataExtension.Init(employeeDEExternalKey);
    var inactiveEmployees = employeeDE.Rows.Retrieve({
        Property: "Status",
        SimpleOperator: "equals",
        Value: "Inactive"
    });

    var previewCount = inactiveEmployees ? inactiveEmployees.length : 0;

    if (!executeDelete) {
        Platform.Response.Write(
            "Dry run only. " + previewCount +
            " inactive employee row(s) returned for preview; no records were deleted. " +
            "Verify the target records before enabling deletion."
        );
    } else {
        var deletedCount = Number(
            Platform.Function.DeleteData(
                employeeDEName,
                ["Status"],
                ["Inactive"]
            )
        );

        if (isNaN(deletedCount) || deletedCount < 0) {
            throw new Error("The Data Extension delete returned an invalid row count.");
        }

        Platform.Response.Write(
            "Inactive employee cleanup completed. Rows deleted: " + deletedCount + "."
        );
    }
} catch (e) {
    Platform.Response.Write(
        "Unable to preview or delete inactive employees. Check the Data Extension configuration and try again."
    );
}
</script>
