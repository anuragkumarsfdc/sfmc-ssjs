<script runat="server">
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

try {
    Platform.Load("Core", "1.1.1");

    var proxy = new Script.Util.WSProxy();
    var objectType = "DataExtensionObject[Employee_DE]";
    var columns = [
        "EmpId",
        "EmpName",
        "EmailAddress",
        "Department",
        "JobTitle",
        "HireDate",
        "Location",
        "Status"
    ];
    var pageSize = 2000;
    var previewLimit = 25;
    var previewRows = [];
    var totalRecords = 0;
    var pageCount = 0;
    var response = proxy.retrieve(objectType, columns, null, { BatchSize: pageSize });

    while (response) {
        if (response.Status !== "OK" && response.Status !== "MoreDataAvailable") {
            throw new Error("WSProxy returned an unsuccessful retrieve status.");
        }

        pageCount++;
        var results = response.Results || [];

        for (var i = 0; i < results.length; i++) {
            var employee = {};
            var properties = results[i].Properties || [];

            for (var propertyIndex = 0; propertyIndex < properties.length; propertyIndex++) {
                employee[properties[propertyIndex].Name] = properties[propertyIndex].Value;
            }

            totalRecords++;
            if (previewRows.length < previewLimit) {
                previewRows.push(employee);
            }
        }

        if (response.HasMoreRows) {
            if (!response.RequestID) {
                throw new Error("WSProxy did not return a continuation request ID.");
            }

            var nextResponse = proxy.getNextBatch(objectType, response.RequestID);
            if (!nextResponse) {
                throw new Error("WSProxy did not return the next result page.");
            }
            response = nextResponse;
        } else {
            response = null;
        }
    }

    var output = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">" +
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" +
        "<title>Employee DE results - paginated SSJS</title>" +
        "<style>body{margin:0;padding:24px;background:#f3f7fa;color:#243b53;font:15px/1.5 Arial,sans-serif}" +
        "main{max-width:1100px;margin:auto;padding:28px;background:#fff;border:1px solid #d9e2ec;border-radius:14px}" +
        "h1{margin-top:0;color:#102a43}p{color:#486581}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;white-space:nowrap}" +
        "th,td{padding:10px 12px;border-bottom:1px solid #d9e2ec;text-align:left}th{background:#e7f6f3;color:#075b63}" +
        ".summary{padding:14px 16px;border-radius:10px;background:#edf7f8;color:#075b63;font-weight:bold}" +
        "</style></head><body><main><h1>Employee Data Extension results</h1>" +
        "<p>All pages were processed using WSProxy continuation requests. The table is a limited preview.</p>" +
        "<div class=\"summary\">Total records processed: " + totalRecords +
        " &nbsp;|&nbsp; Pages retrieved: " + pageCount + "</div>";

    if (previewRows.length === 0) {
        output += "<p>No employee records were returned.</p>";
    } else {
        output += "<div class=\"table-wrap\"><table><thead><tr>" +
            "<th>EmpId</th><th>Employee name</th><th>Email</th><th>Department</th>" +
            "<th>Job title</th><th>Hire date</th><th>Location</th><th>Status</th>" +
            "</tr></thead><tbody>";

        for (var rowIndex = 0; rowIndex < previewRows.length; rowIndex++) {
            var row = previewRows[rowIndex];
            output += "<tr>" +
                "<td>" + htmlEncode(row.EmpId) + "</td>" +
                "<td>" + htmlEncode(row.EmpName) + "</td>" +
                "<td>" + htmlEncode(row.EmailAddress) + "</td>" +
                "<td>" + htmlEncode(row.Department) + "</td>" +
                "<td>" + htmlEncode(row.JobTitle) + "</td>" +
                "<td>" + htmlEncode(row.HireDate) + "</td>" +
                "<td>" + htmlEncode(row.Location) + "</td>" +
                "<td>" + htmlEncode(row.Status) + "</td>" +
                "</tr>";
        }

        output += "</tbody></table></div><p>Preview limited to " +
            previewRows.length + " employee records.</p>";
    }

    output += "</main></body></html>";
    Platform.Response.Write(output);
} catch (e) {
    Platform.Response.Write(
        "Unable to retrieve all Employee_DE records. Check the Data Extension key, field names, and WSProxy response."
    );
}
</script>
