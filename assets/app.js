// Same Day Home Services USA — site scripts (2026-12-31 rebuild).
//
// LEAD CAPTURE CONFIG — the single place to wire the backend:
// Set LEAD_ENDPOINT to the lead-capture endpoint URL (e.g. a Supabase REST
// insert URL) and, if the endpoint needs a public key, LEAD_KEY to the anon
// key. While LEAD_ENDPOINT is empty, the request form falls back to the
// text-message handoff: it composes a prefilled SMS to 347-321-4392 on the
// visitor's own device and shows an on-screen confirmation with a one-tap
// "send by text" button. Nothing is stored server-side in fallback mode.
var SDHS_CONFIG = {
  LEAD_ENDPOINT: "", // <-- set when the Supabase backend is provisioned
  LEAD_KEY: ""
};
if (window.SDHS_LEAD_ENDPOINT) SDHS_CONFIG.LEAD_ENDPOINT = window.SDHS_LEAD_ENDPOINT;
if (window.SDHS_LEAD_KEY) SDHS_CONFIG.LEAD_KEY = window.SDHS_LEAD_KEY;

(function () {
  "use strict";
  var PHONE_SMS = "sms:+13473214392";
  var PHONE_TEL = "tel:+13473214392";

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
  function checkedRadio(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  function checkRadio(name, value) {
    var els = document.querySelectorAll('input[name="' + name + '"]');
    for (var i = 0; i < els.length; i++) {
      if (els[i].value === value) { els[i].checked = true; return true; }
    }
    return false;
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

  // --- Multi-step request form ---
  var reqForm = document.getElementById("request-form");
  if (reqForm) {
    // Preselect from URL params (service pages, city pages, finder pages).
    var svcParam = qs("service");
    if (svcParam) checkRadio("service", svcParam);
    setVal("req-zip", qs("zip"));
    var city = qs("city");
    if (city) {
      var d0 = document.getElementById("req-details");
      if (d0 && !d0.value) d0.value = "City: " + city + "\n";
    }

    var steps = Array.prototype.slice.call(reqForm.querySelectorAll(".ms-step"));
    var progress = document.getElementById("ms-progress");
    var current = 0;

    function showStep(n) {
      current = n;
      steps.forEach(function (s, i) { s.hidden = i !== n; });
      if (progress) {
        var bars = progress.children;
        for (var i = 0; i < bars.length; i++) {
          bars[i].className = i <= n ? "on" : "";
        }
      }
      var first = steps[n].querySelector("input,select,textarea");
      if (first) { try { first.focus({ preventScroll: true }); } catch (e) {} }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function stepValid(n) {
      var fields = steps[n].querySelectorAll("[required]");
      for (var i = 0; i < fields.length; i++) {
        var f = fields[i];
        if (f.type === "radio") {
          if (!checkedRadio(f.name)) return false;
        } else if (f.type === "checkbox") {
          if (!f.checked) return false;
        } else if (!f.value.trim()) {
          return false;
        }
      }
      return true;
    }
    reqForm.querySelectorAll("[data-next]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!stepValid(current)) {
          // Trigger native validation bubbles for the visible step.
          var bad = steps[current].querySelector("[required]:invalid") ||
                    steps[current].querySelector("[required]");
          if (bad && bad.reportValidity) bad.reportValidity();
          return;
        }
        if (current < steps.length - 1) showStep(current + 1);
      });
    });
    reqForm.querySelectorAll("[data-back]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (current > 0) showStep(current - 1);
      });
    });
    showStep(0);

    function photoNames() {
      var inp = document.getElementById("req-photos");
      if (!inp || !inp.files || !inp.files.length) return "";
      var names = [];
      for (var i = 0; i < inp.files.length; i++) names.push(inp.files[i].name);
      return names.join(", ");
    }
    function timingText() {
      var when = val("req-when");
      var date = val("req-date");
      return when + (date ? " (" + date + ")" : "");
    }
    function leadData() {
      return {
        service: checkedRadio("service"),
        zip: val("req-zip"),
        description: val("req-details") || null,
        photos: photoNames() || null,
        timing: timingText(),
        name: val("req-name"),
        phone: val("req-phone"),
        email: val("req-email") || null,
        consent_share: document.getElementById("req-consent").checked,
        source: "site_form",
        created_at: new Date().toISOString()
      };
    }
    function smsUrl(data) {
      var lines = [
        "Hi, I'd like to request home service help.",
        "Service: " + data.service,
        "ZIP: " + data.zip,
        data.description ? "Job: " + data.description : null,
        data.photos ? "Photos: I have photos to share (" + data.photos + ")" : null,
        "When: " + data.timing,
        "Name: " + data.name,
        "Phone: " + data.phone,
        data.email ? "Email: " + data.email : null
      ];
      return PHONE_SMS + "?&body=" + encodeURIComponent(
        lines.filter(function (l) { return l !== null; }).join("\n"));
    }
    function showSuccess(data, capturedOnline) {
      reqForm.hidden = true;
      var panel = document.getElementById("req-success");
      var note = document.getElementById("req-success-note");
      var smsBtn = document.getElementById("req-success-sms");
      if (capturedOnline) {
        note.textContent = "Your request was received online. We check for an independent provider in your ZIP and follow up by text. We ask before sharing your number with a provider.";
        smsBtn.hidden = true;
      } else {
        note.textContent = "Your request is filled in and ready. One last tap: send it to us by text so we can start checking availability in your ZIP. Nothing is sent until you press send in your messaging app.";
        smsBtn.href = smsUrl(data);
        smsBtn.hidden = false;
      }
      panel.hidden = false;
      try { panel.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
    }

    reqForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!stepValid(current)) return;
      var data = leadData();
      var btn = document.getElementById("req-submit");
      var status = document.getElementById("req-status");
      status.hidden = true;
      if (!SDHS_CONFIG.LEAD_ENDPOINT) {
        showSuccess(data, false);
        return;
      }
      btn.disabled = true;
      btn.textContent = "Sending…";
      var headers = { "Content-Type": "application/json" };
      if (SDHS_CONFIG.LEAD_KEY) {
        headers["apikey"] = SDHS_CONFIG.LEAD_KEY;
        headers["Authorization"] = "Bearer " + SDHS_CONFIG.LEAD_KEY;
      }
      fetch(SDHS_CONFIG.LEAD_ENDPOINT, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(data)
      }).then(function (res) {
        if (!res.ok) throw new Error("endpoint " + res.status);
        showSuccess(data, true);
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = "Submit request";
        status.textContent = "The online form didn't go through — your request is ready to send by text instead, or call 347-321-4392.";
        status.hidden = false;
        showSuccess(data, false);
      });
    });
  }

  // --- Provider application form ---
  var provForm = document.getElementById("provider-form");
  if (provForm) {
    function provServices() {
      var boxes = provForm.querySelectorAll('input[name="prov-services"]:checked');
      var out = [];
      boxes.forEach(function (b) { out.push(b.value); });
      var primary = val("prov-service");
      if (!out.length && primary) out.push(primary);
      return out.join(", ");
    }
    function provLines() {
      return [
        "Provider application — Same Day Home Services USA",
        "Services: " + provServices(),
        "Base ZIP: " + val("prov-zip"),
        val("prov-other-zips") ? "Other ZIPs: " + val("prov-other-zips") : null,
        "Business name: " + val("prov-business"),
        "Business email: " + val("prov-email"),
        "Business phone: " + val("prov-phone"),
        "Licensing/insurance status: " + val("prov-license"),
        val("prov-contact") ? "Contact name, service area & availability: " + val("prov-contact") : null
      ].filter(function (l) { return l !== null; });
    }
    provForm.addEventListener("submit", function (e) {
      e.preventDefault();
      window.location.href = PHONE_SMS + "?&body=" + encodeURIComponent(provLines().join("\n"));
    });
    var emailBtn = document.getElementById("provider-email-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        window.location.href =
          "mailto:sibsoner@msn.com?subject=" +
          encodeURIComponent("Provider application — " + (val("prov-business") || provServices())) +
          "&body=" + encodeURIComponent(provLines().join("\n"));
      });
    }
  }
})();
