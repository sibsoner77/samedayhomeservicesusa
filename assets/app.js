// Same Day Home Services USA — form-to-text helpers.
// No backend, no trackers: forms compose an SMS (or email) on the visitor's
// own device, prefilled with the details they typed. Nothing is sent or
// stored until the visitor presses send in their own messaging app.
(function () {
  "use strict";
  var PHONE_SMS = "sms:+13473214392";

  function qs(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
  }
  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }
  function setVal(id, v) {
    var el = document.getElementById(id);
    if (el && v) el.value = v;
  }
  function openSms(lines) {
    var body = lines.filter(function (l) { return l !== null; }).join("\n");
    window.location.href = PHONE_SMS + "?&body=" + encodeURIComponent(body);
  }

  // --- Homepage / service-page picker: service + ZIP -> request page ---
  var picker = document.getElementById("service-picker");
  if (picker) {
    picker.addEventListener("submit", function (e) {
      e.preventDefault();
      var service = val("picker-service");
      var zip = val("picker-zip");
      var url = "request.html?service=" + encodeURIComponent(service);
      if (zip) url += "&zip=" + encodeURIComponent(zip);
      window.location.href = url;
    });
  }

  // --- Request page ---
  var reqForm = document.getElementById("request-form");
  if (reqForm) {
    setVal("req-service", qs("service"));
    setVal("req-zip", qs("zip"));
    var city = qs("city");
    if (city) {
      var d = document.getElementById("req-details");
      if (d && !d.value) d.value = "City: " + city + "\n";
    }
    reqForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var when = val("req-when");
      var date = val("req-date");
      var lines = [
        "Hi, I'd like to request home service help.",
        "Name: " + val("req-name"),
        "Phone: " + val("req-phone"),
        "Service: " + val("req-service"),
        "ZIP: " + val("req-zip"),
        "Timing: " + when + (date ? " (" + date + ")" : ""),
        val("req-details") ? "Details: " + val("req-details") : null
      ];
      openSms(lines);
    });
  }

  // --- Provider application page ---
  var provForm = document.getElementById("provider-form");
  if (provForm) {
    provForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = [
        "Provider application — Same Day Home Services USA",
        "Primary service: " + val("prov-service"),
        "Base ZIP: " + val("prov-zip"),
        val("prov-other-zips") ? "Other ZIPs: " + val("prov-other-zips") : null,
        "Business name: " + val("prov-business"),
        "Business email: " + val("prov-email"),
        "Business phone: " + val("prov-phone"),
        "Licensing/insurance status: " + val("prov-license"),
        val("prov-contact") ? "Contact name, service area & availability: " + val("prov-contact") : null
      ];
      openSms(lines);
    });
    var emailBtn = document.getElementById("provider-email-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        var lines = [
          "Provider application — Same Day Home Services USA",
          "Primary service: " + val("prov-service"),
          "Base ZIP: " + val("prov-zip"),
          val("prov-other-zips") ? "Other ZIPs: " + val("prov-other-zips") : null,
          "Business name: " + val("prov-business"),
          "Business email: " + val("prov-email"),
          "Business phone: " + val("prov-phone"),
          "Licensing/insurance status: " + val("prov-license"),
          val("prov-contact") ? "Contact name, service area & availability: " + val("prov-contact") : null
        ].filter(function (l) { return l !== null; }).join("\n");
        window.location.href =
          "mailto:sibsoner@msn.com?subject=" +
          encodeURIComponent("Provider application — " + (val("prov-business") || val("prov-service"))) +
          "&body=" + encodeURIComponent(lines);
      });
    }
  }
})();
