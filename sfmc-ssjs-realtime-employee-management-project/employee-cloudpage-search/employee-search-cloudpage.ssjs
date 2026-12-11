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

function displayValue(value) {
    if (value === null || typeof value === "undefined" || String(value) === "") {
        return "Not provided";
    }

    return htmlEncode(value);
}

var searchId = "";
var resultMarkup = '<div class="notice">Enter an employee ID to search the Employee Data Extension.</div>';

try {
    Platform.Load("Core", "1.1.1");

    var submittedId = Request.GetFormField("EmpId");
    if (submittedId !== null && typeof submittedId !== "undefined") {
        searchId = String(submittedId).replace(/^\s+|\s+$/g, "");
    }

    if (searchId !== "") {
        if (searchId.length > 20 || /[\x00-\x1F\x7F]/.test(searchId)) {
            resultMarkup = '<div class="notice notice-error">Enter a valid employee ID (up to 20 characters).</div>';
        } else {
            var employeeDE = DataExtension.Init("Employee_DE");
            var employees = employeeDE.Rows.Lookup("EmpId", searchId);

            if (!employees || employees.length === 0) {
                resultMarkup = '<div class="notice">No employee was found for that ID.</div>';
            } else {
                var employee = employees[0];
                resultMarkup = '<section class="result-card" aria-labelledby="result-title">' +
                    '<div class="result-heading"><div><p class="eyebrow">EMPLOYEE RECORD</p>' +
                    '<h2 id="result-title">' + displayValue(employee.EmpName) + '</h2></div>' +
                    '<span class="status-pill">Record found</span></div>' +
                    '<dl class="details-grid">' +
                    '<div class="detail"><dt>Employee ID</dt><dd>' + displayValue(employee.EmpId) + '</dd></div>' +
                    '<div class="detail"><dt>Email address</dt><dd>' + displayValue(employee.EmailAddress) + '</dd></div>' +
                    '<div class="detail"><dt>Department</dt><dd>' + displayValue(employee.Department) + '</dd></div>' +
                    '<div class="detail"><dt>Job title</dt><dd>' + displayValue(employee.JobTitle) + '</dd></div>' +
                    '<div class="detail"><dt>Hire date</dt><dd>' + displayValue(employee.HireDate) + '</dd></div>' +
                    '<div class="detail"><dt>Location</dt><dd>' + displayValue(employee.Location) + '</dd></div>' +
                    '<div class="detail"><dt>Employment status</dt><dd>' + displayValue(employee.Status) + '</dd></div>' +
                    '</dl></section>';
            }
        }
    }
} catch (e) {
    resultMarkup = '<div class="notice notice-error">The employee search could not be completed. Check the Data Extension configuration and try again.</div>';
}

var page = '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="description" content="Search the Employee Data Extension by employee ID">' +
    '<title>Employee directory search</title><style>' +
    ':root{color-scheme:light;--navy:#102a43;--teal:#087e8b;--teal-dark:#066875;--ink:#243b53;--muted:#627d98;--line:#d9e2ec;--surface:#fff;--bg:#f3f7fa;--mint:#e7f6f3;--danger:#a61b1b}' +
    '*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.5}' +
    '.shell{max-width:980px;margin:0 auto;padding:40px 22px 56px}.hero{position:relative;overflow:hidden;padding:38px 40px;border-radius:22px;background:linear-gradient(125deg,#102a43 0%,#145b69 58%,#087e8b 100%);color:#fff;box-shadow:0 18px 42px rgba(16,42,67,.16)}' +
    '.hero:after{content:"";position:absolute;width:260px;height:260px;right:-60px;top:-95px;border:1px solid rgba(255,255,255,.18);border-radius:50%;box-shadow:0 0 0 28px rgba(255,255,255,.05),0 0 0 58px rgba(255,255,255,.04)}' +
    '.brand{position:relative;z-index:1;display:flex;align-items:center;gap:12px;margin-bottom:32px}.brand-mark{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:rgba(255,255,255,.14);font-size:20px;font-weight:800}.brand-name{font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.92}' +
    '.hero h1{position:relative;z-index:1;max-width:640px;margin:0 0 12px;font-size:clamp(30px,5vw,46px);line-height:1.12;letter-spacing:-.035em}.hero-copy{position:relative;z-index:1;max-width:610px;margin:0;color:rgba(255,255,255,.82);font-size:16px}' +
    '.content{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(240px,.7fr);gap:20px;margin-top:22px}.panel{padding:26px;border:1px solid var(--line);border-radius:18px;background:var(--surface);box-shadow:0 8px 26px rgba(16,42,67,.05)}' +
    '.panel h2{margin:0 0 6px;color:var(--navy);font-size:19px}.subcopy{margin:0 0 21px;color:var(--muted);font-size:14px}.field-label{display:block;margin-bottom:8px;color:var(--navy);font-size:13px;font-weight:700}.search-row{display:flex;gap:10px}.search-input{min-width:0;flex:1;height:48px;padding:0 14px;border:1px solid #bcccdc;border-radius:10px;background:#fff;color:var(--ink);font:inherit;outline:none;transition:border-color .15s,box-shadow .15s}.search-input:focus{border-color:var(--teal);box-shadow:0 0 0 3px rgba(8,126,139,.15)}' +
    '.search-button{height:48px;padding:0 19px;border:0;border-radius:10px;background:var(--teal);color:#fff;font:inherit;font-weight:700;cursor:pointer;transition:background .15s,transform .15s}.search-button:hover{background:var(--teal-dark);transform:translateY(-1px)}.search-button:focus-visible{outline:3px solid #83d6d1;outline-offset:3px}' +
    '.notice{margin-top:20px;padding:15px 16px;border:1px solid #cce8e5;border-radius:12px;background:#f0faf8;color:#255b60;font-size:14px}.notice-error{border-color:#f0caca;background:#fff6f6;color:var(--danger)}.result-card{margin-top:20px;padding:22px;border:1px solid var(--line);border-radius:15px;background:#fff}.result-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;padding-bottom:17px;border-bottom:1px solid #e8eef3}.eyebrow{margin:0 0 4px;color:var(--teal);font-size:10px;font-weight:800;letter-spacing:.13em}.result-heading h2{margin:0;color:var(--navy);font-size:22px}.status-pill{flex:none;padding:6px 10px;border-radius:999px;background:var(--mint);color:#12645f;font-size:11px;font-weight:700}.details-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:18px 0 0}.detail{min-width:0}.detail dt{margin-bottom:4px;color:var(--muted);font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}.detail dd{overflow-wrap:anywhere;margin:0;color:var(--ink);font-size:14px;font-weight:600}' +
    '.aside{background:linear-gradient(160deg,#fff 0%,#f4fbfa 100%)}.aside-icon{display:grid;place-items:center;width:38px;height:38px;margin-bottom:15px;border-radius:12px;background:var(--mint);color:var(--teal);font-weight:800}.aside p{margin:8px 0 0;color:var(--muted);font-size:13px}.footer{margin-top:18px;color:var(--muted);font-size:12px;text-align:center}' +
    '@media(max-width:700px){.shell{padding:20px 14px 36px}.hero{padding:27px 24px;border-radius:18px}.brand{margin-bottom:25px}.content{grid-template-columns:1fr}.panel{padding:21px}.aside{order:2}}' +
    '@media(max-width:460px){.search-row{flex-direction:column}.search-button{width:100%}.details-grid{grid-template-columns:1fr}.result-heading{flex-direction:column}.hero-copy{font-size:14px}}' +
    '</style></head><body><main class="shell"><header class="hero"><div class="brand"><div class="brand-mark" aria-hidden="true">E</div><div class="brand-name">Employee directory</div></div>' +
    '<h1>Find an employee</h1><p class="hero-copy">Search the employee directory using a unique employee ID. Results are looked up securely on the server.</p></header>' +
    '<div class="content"><section class="panel" aria-labelledby="search-title"><h2 id="search-title">Search by employee ID</h2>' +
    '<p class="subcopy">Enter the exact EmpId stored in the Employee Data Extension.</p><form method="post">' +
    '<label class="field-label" for="EmpId">Employee ID</label><div class="search-row">' +
    '<input class="search-input" id="EmpId" name="EmpId" type="text" maxlength="20" autocomplete="off" placeholder="For example, EMP-1001" value="' + htmlEncode(searchId) + '" required>' +
    '<button class="search-button" type="submit">Search employee</button></div></form>' + resultMarkup + '</section>' +
    '<aside class="panel aside"><div class="aside-icon" aria-hidden="true">i</div><h2>About this search</h2>' +
    '<p>The page searches Employee_DE by its EmpId primary key and displays the matching record fields.</p>' +
    '<p>Fields that have no value appear as “Not provided”. Use an exact ID; search is not partial or case-insensitive.</p>' +
    '</aside></div><footer class="footer">Employee Directory · Internal use only</footer></main></body></html>';

Platform.Response.Write(page);
</script>
