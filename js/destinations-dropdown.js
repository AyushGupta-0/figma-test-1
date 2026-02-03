/**
 * Destinations dropdown: search, select, chips, keyboard accessible.
 * Unique selection per destination; chip remove; empty state message.
 */
(function () {
  'use strict';

  var DESTINATIONS = {
    popular: [
      { id: 'bali', label: 'Bali [Indonesia]' },
      { id: 'new-zealand', label: 'New Zealand' },
      { id: 'usa', label: 'USA [United States]' },
      { id: 'uk', label: 'United Kingdom' }
    ],
    worldwide: [
      { id: 'worldwide', label: 'World Wide' }
    ],
    europe: [
      { id: 'europe', label: 'All of Europe' }
    ],
    asia: [
      { id: 'asia', label: 'All of Asia' }
    ],
    other: [
      { id: 'austria', label: 'Austria' },
      { id: 'canada', label: 'Canada' },
      { id: 'australia', label: 'Australia' }
    ]
  };

  var SECTION_ORDER = ['popular', 'worldwide', 'europe', 'asia', 'other'];
  var SECTION_TITLES = {
    popular: 'Popular Destinations',
    worldwide: 'World Wide',
    europe: 'All of Europe',
    asia: 'All of Asia',
    other: 'Other'
  };

  function flattenOptions() {
    var list = [];
    SECTION_ORDER.forEach(function (key) {
      (DESTINATIONS[key] || []).forEach(function (item) {
        list.push({ id: item.id, label: item.label, section: key });
      });
    });
    return list;
  }

  function filterOptions(query, all) {
    if (!query || !query.trim()) return all;
    var q = query.trim().toLowerCase();
    return all.filter(function (opt) {
      return opt.label.toLowerCase().indexOf(q) !== -1;
    });
  }

  function initDropdown(container) {
    if (!container) return;

    var input = container.querySelector('.destinations-input');
    var panel = container.querySelector('.destinations-panel');
    var chipsContainer = container.querySelector('.destinations-chips');
    var arrow = container.querySelector('.destinations-arrow');

    if (!input || !panel || !chipsContainer) return;

    var selected = [];
    var allOptions = flattenOptions();
    var highlightedIndex = -1;
    var optionButtons = [];

    function isSelected(id) {
      return selected.some(function (s) { return s.id === id; });
    }

    function renderChips() {
      chipsContainer.innerHTML = '';
      selected.forEach(function (item) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'destinations-chip';
        chip.setAttribute('aria-label', 'Remove ' + item.label);
        chip.innerHTML = '<span>' + escapeHtml(item.label) + '</span> <span class="destinations-chip-remove" aria-hidden="true">×</span>';
        chip.addEventListener('click', function (e) {
          e.preventDefault();
          if (e.target.classList.contains('destinations-chip-remove') || e.target.tagName === 'SPAN') {
            removeDestination(item.id);
          }
        });
        chipsContainer.appendChild(chip);
      });
    }

    function escapeHtml(text) {
      var div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    function removeDestination(id) {
      selected = selected.filter(function (s) { return s.id !== id; });
      renderChips();
    }

    function addDestination(item) {
      if (isSelected(item.id)) return;
      selected.push(item);
      renderChips();
      input.value = '';
      input.placeholder = 'Type or choose your destinations';
      renderPanel('');
      highlightedIndex = -1;
    }

    function renderPanel(query) {
      var filtered = filterOptions(query, allOptions);
      optionButtons = [];

      if (filtered.length === 0) {
        panel.innerHTML = '<div class="destinations-empty" role="status">Destination not found</div>';
        return;
      }

      var bySection = {};
      filtered.forEach(function (opt) {
        if (!bySection[opt.section]) bySection[opt.section] = [];
        bySection[opt.section].push(opt);
      });

      var html = '';
      SECTION_ORDER.forEach(function (sectionKey) {
        var items = bySection[sectionKey];
        if (!items || items.length === 0) return;
        var title = SECTION_TITLES[sectionKey];
        html += '<section><div class="section-title">' + escapeHtml(title) + '</div>';
        items.forEach(function (opt) {
          var disabled = isSelected(opt.id) ? ' aria-disabled="true"' : '';
          html += '<button type="button" class="option" data-id="' + escapeHtml(opt.id) + '" data-label="' + escapeHtml(opt.label) + '" role="option"' + disabled + '>' + escapeHtml(opt.label) + '</button>';
        });
        html += '</section>';
      });

      panel.innerHTML = html;
      optionButtons = [].slice.call(panel.querySelectorAll('button.option'));
    }

    function openPanel() {
      container.classList.add('open');
      renderPanel(input.value);
      input.setAttribute('aria-expanded', 'true');
      highlight(0);
    }

    function closePanel() {
      container.classList.remove('open');
      input.setAttribute('aria-expanded', 'false');
      highlightedIndex = -1;
    }

    function highlight(index) {
      if (index < 0) index = 0;
      if (index >= optionButtons.length) index = optionButtons.length - 1;
      highlightedIndex = index;
      optionButtons.forEach(function (btn, i) {
        btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
        if (i === index) btn.focus();
      });
    }

    function selectHighlighted() {
      if (highlightedIndex >= 0 && optionButtons[highlightedIndex] && optionButtons[highlightedIndex].getAttribute('aria-disabled') !== 'true') {
        var id = optionButtons[highlightedIndex].getAttribute('data-id');
        var label = optionButtons[highlightedIndex].getAttribute('data-label');
        addDestination({ id: id, label: label });
      }
    }

    input.addEventListener('focus', function () {
      openPanel();
    });

    input.addEventListener('input', function () {
      openPanel();
      renderPanel(input.value);
      highlight(0);
    });

    input.addEventListener('keydown', function (e) {
      if (!container.classList.contains('open')) {
        if (e.key === 'ArrowDown' || e.key === 'Enter') {
          e.preventDefault();
          openPanel();
        }
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        highlight(highlightedIndex + 1);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        highlight(highlightedIndex - 1);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        selectHighlighted();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        closePanel();
      }
    });

    panel.addEventListener('click', function (e) {
      var btn = e.target.closest('button.option');
      if (!btn || btn.getAttribute('aria-disabled') === 'true') return;
      addDestination({
        id: btn.getAttribute('data-id'),
        label: btn.getAttribute('data-label')
      });
    });

    document.addEventListener('click', function (e) {
      if (!container.contains(e.target)) closePanel();
    });

    container.querySelector('.destinations-input-wrap')?.addEventListener('click', function (e) {
      if (e.target === input || e.target === arrow || arrow.contains(e.target)) {
        if (container.classList.contains('open')) closePanel();
        else openPanel();
      }
    });

    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-haspopup', 'listbox');
    panel.setAttribute('role', 'listbox');

    renderChips();
  }

  function initAll() {
    var containers = document.querySelectorAll('.destinations-dropdown');
    containers.forEach(initDropdown);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
