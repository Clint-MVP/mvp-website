(function () {
  var year = document.getElementById("yr");
  if (year) year.textContent = String(new Date().getFullYear());

  var form = document.getElementById("quote-form");
  var msg = document.getElementById("form-msg");
  if (!form) return;

  function val(id) {
    var el = document.getElementById(id);
    return el ? (el.value || "").trim() : "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = val("qf-name");
    var phone = val("qf-phone");
    var suburb = val("qf-suburb");
    var roleEl = form.querySelector('input[name="role"]:checked');
    var role = roleEl ? roleEl.value : "";
    var job = val("qf-job");

    if (!name || !phone || !suburb || !role || !job) {
      msg.className = "form-msg err";
      msg.textContent = "Please fill in name, phone, suburb, who you are, and the job.";
      return;
    }

    var body = [
      "Name: " + name,
      "Phone: " + phone,
      "Suburb: " + suburb,
      "I am: " + role,
      "Job: " + job
    ].join("\n");

    var href =
      "mailto:admin@mvppropertyservices.com.au" +
      "?subject=" + encodeURIComponent("Quote request — " + suburb) +
      "&body=" + encodeURIComponent(body);

    msg.className = "form-msg ok";
    msg.textContent = "Opening your email app to send… If nothing happens, call 1300 24 36 24.";
    window.location.href = href;
  });
})();
