/* SMIYA DYAL — Beauty Studio, Ankara
   WhatsApp links, mobile drawer, reveal animations, booking form. */
(function () {
  "use strict";

  var WA_NUMBER = "905320000000";

  function waLink(message) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  /* --- WhatsApp links ------------------------------------------------ */
  var waLinks = document.querySelectorAll("[data-wa]");
  Array.prototype.forEach.call(waLinks, function (el) {
    var msg = el.getAttribute("data-msg") || "Merhaba Smiya Dyal, randevu almak istiyorum.";
    el.setAttribute("href", waLink(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  /* --- Sticky header state ------------------------------------------- */
  var header = document.getElementById("header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* --- Mobile drawer ------------------------------------------------- */
  var menuBtn = document.getElementById("menuBtn");
  var drawer = document.getElementById("drawer");

  function setDrawer(open) {
    if (!menuBtn || !drawer) return;
    drawer.classList.toggle("is-open", open);
    menuBtn.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("is-locked", open);
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      setDrawer(!drawer.classList.contains("is-open"));
    });
    Array.prototype.forEach.call(drawer.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () { setDrawer(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setDrawer(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) setDrawer(false);
    });
  }

  /* --- Reveal on scroll ---------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add("is-in"); });
  }

  /* --- Booking form --------------------------------------------------- */
  var form = document.getElementById("bookingForm");
  if (!form) return;

  var nameInput = document.getElementById("name");
  var phoneInput = document.getElementById("phone");
  var serviceInput = document.getElementById("service");
  var dateInput = document.getElementById("date");
  var errorBox = document.getElementById("formError");

  var today = new Date();
  var iso = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");
  if (dateInput) dateInput.min = iso;

  function clearError() {
    if (errorBox) {
      errorBox.textContent = "";
      errorBox.classList.remove("is-visible");
    }
    [nameInput, phoneInput, serviceInput, dateInput].forEach(function (el) {
      if (el) el.classList.remove("is-invalid");
    });
  }

  function fail(message, field) {
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.classList.add("is-visible");
    }
    if (field) {
      field.classList.add("is-invalid");
      field.focus();
    }
  }

  function formatDate(value) {
    var d = new Date(value + "T00:00:00");
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var name = (nameInput.value || "").trim();
    var phone = (phoneInput.value || "").trim();
    var service = serviceInput.value;
    var date = dateInput.value;

    if (name.length < 2) {
      return fail("Lütfen adınızı ve soyadınızı yazın.", nameInput);
    }
    if (phone.replace(/\D/g, "").length < 10) {
      return fail("Lütfen geçerli bir telefon numarası girin.", phoneInput);
    }
    if (!service) {
      return fail("Lütfen bir hizmet seçin.", serviceInput);
    }
    if (!date) {
      return fail("Lütfen randevu tarihini seçin.", dateInput);
    }

    var message =
      "Merhaba Smiya Dyal! 🌸\n" +
      "Randevu talebim:\n" +
      "• Ad Soyad: " + name + "\n" +
      "• Telefon: " + phone + "\n" +
      "• Hizmet: " + service + "\n" +
      "• Tarih: " + formatDate(date) + "\n" +
      "Müsaitliğinizi öğrenebilir miyim?";

    window.open(waLink(message), "_blank", "noopener,noreferrer");
  });

  /* --- Year ----------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
