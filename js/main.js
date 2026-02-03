/**
 * Shared behaviour: trip type toggle, date inputs, traveller age, form submit.
 */
(function () {
  'use strict';

  function initTripTypeToggle(container) {
    var wrapper = document.querySelector(container || '.trip-type-toggle');
    if (!wrapper) return;
    var single = wrapper.querySelector('[data-trip="single"]');
    var multi = wrapper.querySelector('[data-trip="multi"]');
    if (!single || !multi) return;

    function setActive(btn) {
      single.classList.remove('bg-orange-500', 'text-white');
      single.classList.add('bg-white', 'text-gray-800');
      multi.classList.remove('bg-orange-500', 'text-white');
      multi.classList.add('bg-white', 'text-gray-800');
      btn.classList.remove('bg-white', 'text-gray-800');
      btn.classList.add('bg-orange-500', 'text-white');
    }

    single.addEventListener('click', function () { setActive(single); });
    multi.addEventListener('click', function () { setActive(multi); });
  }

  function initTravellerAge(container) {
    var wrap = document.querySelector(container || '.traveller-age-wrap');
    if (!wrap) return;
    var input = wrap.querySelector('input[type="number"]');
    var plusBtn = wrap.querySelector('.traveller-age-plus');
    if (!input || !plusBtn) return;

    plusBtn.addEventListener('click', function () {
      var n = parseInt(input.value, 10) || 0;
      input.value = Math.min(99, n + 1);
    });
  }

  function initGetQuoteForm() {
    var form = document.getElementById('get-quote-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      window.location.href = 'plan-option.html';
    });
  }

  function initPlanOptionPage() {
    var backLink = document.querySelector('.back-to-quote');
    if (backLink) {
      backLink.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'index.html';
      });
    }
    var choosePlanBtns = document.querySelectorAll('.choose-plan-btn');
    choosePlanBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'travellers.html';
      });
    });
  }

  function initTravellersPage() {
    var backLink = document.querySelector('.back-to-plan');
    if (backLink) {
      backLink.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'plan-option.html';
      });
    }
  }

  function init() {
    initTripTypeToggle();
    initTravellerAge();
    initGetQuoteForm();
    initPlanOptionPage();
    initTravellersPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
