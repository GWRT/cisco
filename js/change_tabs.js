(function () {
  "use strict";

  function getEl(id) {
    return document.getElementById(id);
  }

  // cambio de imagen principal desde las miniaturas
  function setActiveThumb(thumb) {
    var thumbs = document.querySelectorAll('[onclick*="toExchangeImage"]');
    thumbs.forEach(function (el) {
      var box = el.parentElement;
      if (!box) return;
      box.classList.remove("border-blue-500", "ring-2", "ring-blue-400");
    });
    var active = thumb && thumb.parentElement;
    if (active) active.classList.add("border-blue-500", "ring-2", "ring-blue-400");
  }

  function toExchangeImage(thumb) {
    var main = getEl("img_main");
    if (!main || !thumb) return;

    main.src = thumb.src;
    main.alt = thumb.alt || main.alt;
    setActiveThumb(thumb);
  }

  // marca de la imagen mostrada por defecto
  function highlightInitialThumb() {
    var main = getEl("img_main");
    var thumbs = document.querySelectorAll('[onclick*="toExchangeImage"]');
    if (!main || !thumbs.length) return;

    var match = null;
    thumbs.forEach(function (el) {
      if (!match && el.src === main.src) match = el;
    });
    setActiveThumb(match || thumbs[0]);
  }

  // modal de imagen ampliada
  function viewImage(src) {
    var modal = getEl("image-modal");
    var modalImg = getEl("modal-image");
    if (!modal || !modalImg) return;

    modalImg.src = src;
    modal.classList.remove("hidden");
    // Evita el scroll del fondo
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    var modal = getEl("image-modal");
    var modalImg = getEl("modal-image");
    if (!modal) return;

    modal.classList.add("hidden");
    if (modalImg) modalImg.src = "";
    document.body.style.overflow = "";
  }

  //pestanias producto / imagenes
  var ACTIVE_CLASSES = ["bg-blue-600", "text-white"];
  var INACTIVE_CLASSES = ["bg-gray-100", "text-gray-700"];

  function setButtonState(btn, isActive) {
    if (!btn) return;
    var add = isActive ? ACTIVE_CLASSES : INACTIVE_CLASSES;
    var remove = isActive ? INACTIVE_CLASSES : ACTIVE_CLASSES;
    btn.classList.add.apply(btn.classList, add);
    btn.classList.remove.apply(btn.classList, remove);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  }

  function showTab(tab) {
    var infoSection = getEl("information-section");
    var imagesSection = getEl("images-section");
    var productTab = getEl("product-tab");
    var imagesTab = getEl("images-tab");

    var showImages = tab === "images";

    if (infoSection) infoSection.classList.toggle("hidden", showImages);
    if (imagesSection) imagesSection.classList.toggle("hidden", !showImages);

    setButtonState(productTab, !showImages);
    setButtonState(imagesTab, showImages);
  }

  function initTabs() {
    var productTab = getEl("product-tab");
    var imagesTab = getEl("images-tab");

    if (productTab) {
      productTab.addEventListener("click", function () {
        showTab("product");
      });
    }
    if (imagesTab) {
      imagesTab.addEventListener("click", function () {
        showTab("images");
      });
    }
  }

  //init
  function init() {
    initTabs();
    highlightInitialThumb();

    var modal = getEl("image-modal");
    if (modal) {
      // cerrar modal la hacer click fuera
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    // cerrar modal con Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.key === "Esc") closeModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // exponer las funciones
  window.toExchangeImage = toExchangeImage;
  window.viewImage = viewImage;
  window.closeModal = closeModal;
})();
