/* ========== Touché Beauty Lounge — Cairo ========== */
(function () {
  "use strict";

  /* --- business number (international, no + or spaces) --- */
  var WA_NUMBER = "201500034123";

  var SERVICE_NAMES = [
    "صبغة شعر", "تركيب رموش", "رفع رموش", "سيشوار",
    "مناكير جل", "مكياج", "عناية بالبشرة", "تسريحات شعر"
  ];

  function waLink(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  var GENERAL_MSG =
    "أهلاً Touché Beauty Lounge 👋\n" +
    "عايزة أحجز موعد في الصالون (الزمالك). ممكن أعرف المواعيد المتاحة؟";

  function serviceMsg(service) {
    return "أهلاً Touché Beauty Lounge 👋\n" +
      "عايزة أحجز موعد لـ *" + service + "* في فرع الزمالك.\n" +
      "ممكن أعرف المواعيد المتاحة والأسعار؟";
  }

  /* ---------- build every WhatsApp link ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var service = el.getAttribute("data-wa");
    var msg = service && SERVICE_NAMES.indexOf(service) > -1 ? serviceMsg(service) : GENERAL_MSG;
    el.setAttribute("href", waLink(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ---------- header scroll state ---------- */
  var header = document.getElementById("hdr");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add("is-stuck");
    else header.classList.remove("is-stuck");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile drawer ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  function setNav(open) {
    if (!nav || !burger) return;
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
  }

  if (burger && nav) {
    burger.addEventListener("click", function () {
      setNav(nav.classList.contains("is-open") === false);
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) setNav(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- booking form ---------- */
  var form = document.getElementById("bookForm");
  var dateInput = document.getElementById("fDate");
  var err = document.getElementById("formErr");

  if (dateInput) {
    var today = new Date();
    var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 10);
    dateInput.min = iso;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var service = form.elements.service.value;
      var date = form.elements.date.value;

      var phoneOk = /^[0-9+\s()-]{8,18}$/.test(phone);
      var ok = name.length >= 2 && phoneOk && service && date;

      if (err) err.hidden = ok;
      if (!ok) {
        if (err) err.textContent = "من فضلك اكملي كل البيانات بشكل صحيح.";
        return;
      }

      var msg = "أهلاً Touché Beauty Lounge 👋\n" +
        "عايزة أحجز موعد:\n" +
        "• الاسم: " + name + "\n" +
        "• الموبايل: " + phone + "\n" +
        "• الخدمة: " + service + "\n" +
        "• التاريخ: " + date + "\n\n" +
        "من فضلكم أكدوا الموعد.";

      window.open(waLink(msg), "_blank", "noopener");
    });
  }

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
