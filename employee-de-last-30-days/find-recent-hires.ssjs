<script runat="server">
try {
    Platform.Load("Core", "1.1.1");

    function formatDateOnly(date) {
        var month = date.getMonth() + 1;
        var day = date.getDate();
        var monthText = month < 10 ? "0" + month : String(month);
        var dayText = day < 10 ? "0" + day : String(day);

        return date.getFullYear() + "-" + monthText + "-" + dayText;
    }

    function getDateOnly(value) {
        if (value === null || typeof value === "undefined") {
            return "";
        }

        var text = String(value);
        var isoDate = text.match(/^(\d{4}-\d{2}-\d{2})/);

        if (isoDate) {
            return isoDate[1];
        }

        var parsedDate = new Date(text);
        if (isNaN(parsedDate.getTime())) {
            return "";
        }

        return formatDateOnly(parsedDate);
    }

    function htmlEncode(value) {
        if (value === null || typeof value === "undefined") {
            return "";
        }

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    var today = new Date();
    var todayText = formatDateOnly(today);
    var cutoff = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    cutoff.setDate(cutoff.getDate() - 30);
    var cutoffText = formatDateOnly(cutoff);

    var employeeDE = DataExtension.Init("Employee_DE");
    var employees = employeeDE.Rows.Retrieve({
        Property: "HireDate",
        SimpleOperator: "greaterThanOrEqual",
        Value: cutoffText
    });

    var recentHires = [];
    if (employees && employees.length > 0) {
        for (var i = 0; i < employees.length; i++) {
            var hireDate = getDateOnly(employees[i].HireDate);

            if (hireDate >= cutoffText && hireDate <= todayText) {
                recentHires.push({
                    EmpId: employees[i].EmpId,
                    EmpName: employees[i].EmpName,
                    Department: employees[i].Department,
                    HireDate: hireDate,
                    Location: employees[i].Location,
                    Status: employees[i].Status
                });
            }
        }
    }

    var output = "<h1>Employees hired in the last 30 days</h1>";
    output += "<p>Date range: " + htmlEncode(cutoffText) + " through " + htmlEncode(todayText) + " (inclusive)</p>";
    output += "<p>Matching employees: " + recentHires.length + "</p>";

    if (recentHires.length === 0) {
        output += "<p>No employee records were found in this date range.</p>";
    } else {
        output += "<table border=\"1\"><thead><tr>";
        output += "<th>Employee ID</th><th>Name</th><th>Department</th><th>Hire date</th><th>Location</th><th>Status</th>";
        output += "</tr></thead><tbody>";

        for (var rowIndex = 0; rowIndex < recentHires.length; rowIndex++) {
            var employee = recentHires[rowIndex];
            output += "<tr>";
            output += "<td>" + htmlEncode(employee.EmpId) + "</td>";
            output += "<td>" + htmlEncode(employee.EmpName) + "</td>";
            output += "<td>" + htmlEncode(employee.Department) + "</td>";
            output += "<td>" + htmlEncode(employee.HireDate) + "</td>";
            output += "<td>" + htmlEncode(employee.Location) + "</td>";
            output += "<td>" + htmlEncode(employee.Status) + "</td>";
            output += "</tr>";
        }

        output += "</tbody></table>";
    }

    Platform.Response.Write(output);
} catch (e) {
    Platform.Response.Write("Unable to retrieve recent employee records. Check the Data Extension configuration and try again.");
}
</script>
