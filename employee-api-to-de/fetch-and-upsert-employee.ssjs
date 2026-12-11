<script runat="server">
try {
    Platform.Load("Core", "1.1.1");

    var apiUrl = "https://dummyjson.com/users/1";
    var employeeDEExternalKey = "Employee_DE";

    var request = new Script.Util.HttpRequest(apiUrl);
    request.method = "GET";
    request.contentType = "application/json";
    request.setHeader("Accept", "application/json");
    request.continueOnError = true;
    request.timeout = 30;

    var response = request.send();
    var statusCode = Number(response.statusCode);

    if (statusCode < 200 || statusCode >= 300) {
        throw new Error("External employee API returned a non-success status.");
    }

    var apiEmployee = Platform.Function.ParseJSON(response.content);
    if (!apiEmployee || !apiEmployee.id || !apiEmployee.firstName || !apiEmployee.lastName) {
        throw new Error("External API response is missing required employee fields.");
    }

    var company = apiEmployee.company || {};
    var employee = {
        EmpId: "API-" + String(apiEmployee.id),
        EmpName: String(apiEmployee.firstName) + " " + String(apiEmployee.lastName),
        EmailAddress: apiEmployee.email ? String(apiEmployee.email) : "",
        Department: company.department ? String(company.department) : "",
        JobTitle: company.title ? String(company.title) : ""
    };

    if (employee.EmpId.length > 20 || employee.EmpName.length > 100 ||
        employee.EmailAddress.length > 254 || employee.Department.length > 50 ||
        employee.JobTitle.length > 100) {
        throw new Error("Mapped employee data exceeds a Data Extension field limit.");
    }

    var rowsAffected = Platform.Function.UpsertData(
        employeeDEExternalKey,
        ["EmpId"],
        [employee.EmpId],
        ["EmpName", "EmailAddress", "Department", "JobTitle"],
        [employee.EmpName, employee.EmailAddress, employee.Department, employee.JobTitle]
    );

    if (Number(rowsAffected) !== 1) {
        throw new Error("The Data Extension upsert did not affect exactly one row.");
    }

    Platform.Response.Write("The external employee response was upserted into Employee_DE.");
} catch (e) {
    Platform.Response.Write("Unable to retrieve or store the external employee record. Check the API and Data Extension configuration.");
}
</script>
