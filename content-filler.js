(() => {
  // Simple meaningful fake data generator
  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const firstNames = [
    "Asha",
    "Rajat",
    "Maya",
    "Arjun",
    "Lina",
    "Karan",
    "Sana",
    "Vikram",
    "Priya",
    "Dev",
  ];
  const lastNames = [
    "Sharma",
    "Singh",
    "Patel",
    "Mehta",
    "Kapoor",
    "Gupta",
    "Rao",
    "Iyer",
    "Das",
    "Chaudhary",
  ];
  const streets = [
    "MG Road",
    "Marine Drive",
    "Brigade Road",
    "Church Street",
    "Park Street",
    "Salt Lake",
  ];
  const companies = [
    "Acme Labs",
    "Bluewave Solutions",
    "Nimbus Tech",
    "Polaris Ltd",
    "Aurora Systems",
  ];
  const jobTitles = [
    "Software Engineer",
    "Product Manager",
    "UX Designer",
    "QA Engineer",
    "Data Analyst",
    "DevOps Engineer",
    "Sales Manager",
    "Customer Success Manager",
    "Marketing Lead",
    "HR Generalist",
  ];
  const departments = [
    "Engineering",
    "Product",
    "Design",
    "Quality Assurance",
    "Data",
    "Operations",
    "Sales",
    "Marketing",
    "Customer Success",
    "Human Resources",
  ];
  const locations = [
    "Bengaluru, India",
    "Mumbai, India",
    "New Delhi, India",
    "Kolkata, India",
    "Chennai, India",
    "Pune, India",
    "Hyderabad, India",
    "Remote",
  ];

  function pick(arr) {
    return arr[randomInt(0, arr.length - 1)];
  }

  function genName() {
    return `${pick(firstNames)} ${pick(lastNames)}`;
  }
  function genFirst() {
    return pick(firstNames);
  }
  function genLast() {
    return pick(lastNames);
  }
  function genEmail(name) {
    const base = (name || genName()).toLowerCase().replace(/[^a-z0-9]/g, ".");
    return base + randomInt(1, 99) + "@example.test";
  }
  function genPhone() {
    return "+91" + ("" + randomInt(6000000000, 9999999999));
  }
  function genCompany() {
    return pick(companies);
  }
  function genAddress() {
    return `${randomInt(1, 399)}, ${pick(streets)}, ${
      ["Bangalore", "Mumbai", "Delhi", "Kolkata"][randomInt(0, 3)]
    }`;
  }
  function genCity() {
    return pick(["Bengaluru", "Mumbai", "New Delhi", "Kolkata", "Chennai"]);
  }
  function genZip() {
    return "" + randomInt(110001, 999999);
  }
  function genDate() {
    const y = randomInt(1975, 2000);
    const m = randomInt(1, 12).toString().padStart(2, "0");
    const d = randomInt(1, 28).toString().padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  function genPassword() {
    return "P@ssw0rd" + randomInt(10, 99);
  }
  function genText() {
    return "This is test data — ignore.";
  }

  // New generators
  function genJobTitle() {
    return pick(jobTitles);
  }
  function genDepartment() {
    return pick(departments);
  }
  function genLocation() {
    return pick(locations);
  }

  // Helpers to check heuristics
  function attrMatch(el, patterns) {
    const v = (
      (el.name || "") +
      " " +
      (el.id || "") +
      " " +
      (el.placeholder || "")
    ).toLowerCase();
    for (const p of patterns) if (v.includes(p)) return true;
    // check associated label
    const labels = document.querySelectorAll("label");
    for (const lab of labels) {
      if (lab.htmlFor && el.id && lab.htmlFor === el.id) {
        if (patterns.some((p) => lab.innerText.toLowerCase().includes(p)))
          return true;
      }
      if (
        lab.contains(el) &&
        patterns.some((p) => lab.innerText.toLowerCase().includes(p))
      )
        return true;
    }
    return false;
  }

  function fillInput(el) {
    if (el.disabled || el.readOnly) return;
    const type = (el.type || "").toLowerCase();

    // job title / department / location heuristics first
    if (
      attrMatch(el, ["job", "title", "designation", "role"]) &&
      !attrMatch(el, ["email", "name", "password"])
    ) {
      el.value = genJobTitle();
      return;
    }
    if (attrMatch(el, ["department", "dept", "team"])) {
      el.value = genDepartment();
      return;
    }
    if (attrMatch(el, ["location", "loc", "city", "office"])) {
      // prefer a full location string
      el.value = genLocation();
      return;
    }

    // existing heuristics
    if (attrMatch(el, ["first", "firstname", "givenname"])) {
      el.value = genFirst();
      return;
    }
    if (attrMatch(el, ["last", "lastname", "surname", "family"])) {
      el.value = genLast();
      return;
    }
    if (
      attrMatch(el, ["name"]) &&
      !attrMatch(el, ["company", "organisation", "organization"])
    ) {
      el.value = genName();
      return;
    }
    if (attrMatch(el, ["email", "e-mail", "mail"])) {
      el.value = genEmail(el.name || el.id || el.placeholder);
      return;
    }
    if (type === "email") {
      el.value = genEmail();
      return;
    }
    if (attrMatch(el, ["phone", "mobile", "tel"])) {
      el.value = genPhone();
      return;
    }
    if (type === "tel") {
      el.value = genPhone();
      return;
    }
    if (attrMatch(el, ["company", "organisation", "organization", "org"])) {
      el.value = genCompany();
      return;
    }
    if (attrMatch(el, ["address", "addr", "street"])) {
      el.value = genAddress();
      return;
    }
    if (attrMatch(el, ["city", "town"])) {
      el.value = genCity();
      return;
    }
    if (attrMatch(el, ["zip", "postal", "pincode"])) {
      el.value = genZip();
      return;
    }
    if (type === "date" || attrMatch(el, ["dob", "birth", "date"])) {
      el.value = genDate();
      return;
    }
    if (type === "password" || attrMatch(el, ["password", "pwd"])) {
      el.value = genPassword();
      return;
    }
    if (
      el.tagName.toLowerCase() === "textarea" ||
      attrMatch(el, ["message", "notes", "comment", "bio"])
    ) {
      el.value = genText();
      return;
    }
    if (type === "number") {
      el.value = randomInt(1, 100);
      return;
    }
    // fallback: if input expects text
    if (type === "text" || !type) {
      el.value = genText();
      return;
    }
  }

  // Fill selects (choose first non-disabled option that isn't placeholder)
  function fillSelect(sel) {
    if (sel.disabled) return;

    // If select looks like department/job/location, try to pick a matching option by text
    const lowerName = (
      (sel.name || "") +
      " " +
      (sel.id || "") +
      " " +
      (sel.getAttribute("aria-label") || "")
    ).toLowerCase();
    const options = Array.from(sel.options);

    if (/dept|department|team/.test(lowerName)) {
      for (const opt of options)
        if (
          !opt.disabled &&
          opt.value &&
          departments
            .map((d) => d.toLowerCase())
            .includes(opt.innerText.trim().toLowerCase())
        ) {
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
    }
    if (/job|title|role|designation/.test(lowerName)) {
      for (const opt of options)
        if (
          !opt.disabled &&
          opt.value &&
          jobTitles
            .map((j) => j.toLowerCase())
            .includes(opt.innerText.trim().toLowerCase())
        ) {
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
    }
    if (/location|loc|city|office/.test(lowerName)) {
      for (const opt of options)
        if (
          !opt.disabled &&
          opt.value &&
          locations
            .map((l) => l.toLowerCase())
            .includes(opt.innerText.trim().toLowerCase())
        ) {
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
    }

    // generic heuristic: pick first meaningful option
    for (const opt of options) {
      if (
        !opt.disabled &&
        opt.value &&
        opt.value !== "" &&
        !/select/i.test(opt.innerText)
      ) {
        sel.value = opt.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        return;
      }
    }
    // fallback to first option
    if (options.length) {
      sel.selectedIndex = 0;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  // Main: target visible inputs inside forms or on page
  const allInputs = Array.from(
    document.querySelectorAll("input, textarea, select")
  ).filter((el) => {
    // visible checks
    const style = window.getComputedStyle(el);
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      el.offsetParent !== null
    );
  });

  // Prefer inputs inside the currently focused form (if any)
  const focused = document.activeElement;
  let formToFill = null;
  if (focused && focused.form) formToFill = focused.form;
  if (!formToFill) {
    // find the largest form on the page (heuristic)
    const forms = Array.from(document.forms);
    if (forms.length) {
      forms.sort((a, b) => b.elements.length - a.elements.length);
      formToFill = forms[0];
    }
  }

  let targets;
  if (formToFill) {
    targets = Array.from(
      formToFill.querySelectorAll("input, textarea, select")
    ).filter((el) => {
      const style = window.getComputedStyle(el);
      return (
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        el.offsetParent !== null
      );
    });
  } else {
    targets = allInputs;
  }

  // Fill each target
  for (const el of targets) {
    try {
      if (el.type === "file") return;
      if (el.tagName.toLowerCase() === "select") fillSelect(el);
      else fillInput(el);
      // fire input/change events so frameworks pick it up
      // Only dispatch events if the element is still in the DOM
      if (document.contains(el)) {
        try {
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        } catch (dispatchErr) {
          console.warn("fake-filler: dispatch failed for", el, dispatchErr);
        }
      }
    } catch (e) {
      // ignore per-field errors
      console.warn("fake-filler error on", el, e);
    }
  }

  // Provide a small visual cue
  (function showToast() {
    const div = document.createElement("div");
    div.innerText =
      "Fake Filler: filled " +
      targets.length +
      " field" +
      (targets.length !== 1 ? "s" : "");
    Object.assign(div.style, {
      position: "fixed",
      right: "12px",
      bottom: "12px",
      background: "#222",
      color: "white",
      padding: "8px 12px",
      borderRadius: "8px",
      zIndex: 999999,
      fontSize: "13px",
      opacity: "0.95",
    });
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 2400);
  })();
})();
