export const clickFunnelsCss = String.raw`/* ClickFunnels Multi-Step Kit - Palette A */
.cfms-root,
.cfms-root * {
  box-sizing: border-box;
}

.cfms-root {
  --bg: #0B1220;
  --surface: #0F1B2D;
  --surface2: #12233A;
  --border: rgba(255, 255, 255, 0.08);
  --borderFallback: #22324A;
  --text: #EAF1FF;
  --text2: #A9B7D0;
  --muted: #7F91B0;
  --primary: #3B82F6;
  --primaryHover: #2563EB;
  --primaryPressed: #1D4ED8;
  --focusRing: rgba(59, 130, 246, 0.35);
  --error: #EF4444;
  color: var(--text);
  font-family: "Manrope", "Segoe UI", sans-serif;
}

.cfms-card {
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
  padding: 24px;
  border-radius: 18px;
  border: 1px solid var(--border);
  background:
    radial-gradient(circle at top right, rgba(59, 130, 246, 0.12), transparent 40%),
    linear-gradient(160deg, var(--surface), var(--surface2));
  box-shadow: 0 20px 40px rgba(4, 10, 22, 0.38);
}

.cfms-step-label {
  margin: 0 0 6px;
  color: var(--text2);
  font-size: 0.9rem;
}

.cfms-step-title {
  margin: 0;
  color: var(--text);
  font-size: 1.45rem;
  line-height: 1.3;
}

.cfms-progress-track {
  margin: 16px 0 20px;
  width: 100%;
  height: 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.cfms-progress-bar {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--primary), #60a5fa);
  transition: width 220ms ease;
}

.cfms-step-dots {
  display: flex;
  gap: 8px;
  margin-bottom: 18px;
}

.cfms-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
}

.cfms-dot.is-active {
  background: var(--primary);
  box-shadow: 0 0 0 4px var(--focusRing);
}

.cfms-grid {
  display: grid;
  gap: 16px;
}

.cfms-label {
  display: block;
  margin-bottom: 7px;
  color: var(--text2);
  font-size: 0.92rem;
}

.cfms-input,
.cfms-select {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 1rem;
  color: var(--text);
  background: rgba(255, 255, 255, 0.04);
  outline: none;
  transition: border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease;
}

.cfms-input::placeholder {
  color: rgba(233, 241, 255, 0.45);
}

.cfms-input:focus,
.cfms-select:focus {
  border-color: var(--primary);
  background: rgba(59, 130, 246, 0.08);
  box-shadow: 0 0 0 3px var(--focusRing);
}

.cfms-radio-list {
  display: grid;
  gap: 10px;
}

.cfms-radio {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 12px;
  color: var(--text);
  background: rgba(255, 255, 255, 0.03);
}

.cfms-radio input {
  accent-color: var(--primary);
}

.cfms-error {
  margin-top: 7px;
  font-size: 0.84rem;
  color: var(--error);
}

.cfms-actions {
  margin-top: 22px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.cfms-btn {
  min-height: 44px;
  border-radius: 12px;
  padding: 10px 16px;
  border: 1px solid transparent;
  font-weight: 600;
  cursor: pointer;
  transition: transform 140ms ease, background-color 140ms ease;
}

.cfms-btn:active {
  transform: translateY(1px);
}

.cfms-btn-back {
  color: var(--text2);
  border-color: var(--border);
  background: transparent;
}

.cfms-btn-next,
.cfms-btn-submit {
  margin-left: auto;
  color: #ffffff;
  background: var(--primary);
}

.cfms-btn-next:hover,
.cfms-btn-submit:hover {
  background: var(--primaryHover);
}

.cfms-btn-next:active,
.cfms-btn-submit:active {
  background: var(--primaryPressed);
}

.cfms-btn[disabled] {
  cursor: not-allowed;
  opacity: 0.75;
}

.cfms-native-hidden {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  margin: -1px !important;
  border: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
  clip: rect(0 0 0 0) !important;
  white-space: nowrap !important;
}

@media (max-width: 640px) {
  .cfms-card {
    padding: 18px;
    border-radius: 14px;
  }

  .cfms-step-title {
    font-size: 1.22rem;
  }

  .cfms-actions {
    flex-direction: column;
  }

  .cfms-btn {
    width: 100%;
  }

  .cfms-btn-next,
  .cfms-btn-submit {
    margin-left: 0;
  }
}`;

export const clickFunnelsJs = String.raw`(() => {
  var DEBUG = false;

  var config = {
    formSelector: '[data-cf-multistep-form="lead"]',
    nativeSubmitSelector: '[data-cf-native-submit]',
    fieldSelector: '[data-cf-field]',
    generatedFieldPrefix: 'cf_custom_',
    antiDoubleSubmitMs: 10000,
  };

  var generatedNameMap = {
    businessType: 'business_type',
    question1: 'question_1',
    question2: 'question_2',
    question3: 'question_3',
    phone: 'phone',
  };

  var fieldDefinitions = {
    name: {
      label: 'Name',
      type: 'text',
      placeholder: 'Max Mustermann',
    },
    businessType: {
      label: 'Business type',
      type: 'radio',
      options: [
        { value: 'agency', label: 'Agency' },
        { value: 'ecommerce', label: 'E-Commerce' },
        { value: 'coach', label: 'Coaching / Consulting' },
        { value: 'local', label: 'Local Business' },
        { value: 'saas', label: 'SaaS / Tech' },
      ],
    },
    question1: {
      label: 'Question 1',
      type: 'text',
      placeholder: 'What is your biggest bottleneck right now?',
    },
    email: {
      label: 'Email',
      type: 'email',
      placeholder: 'name@firma.de',
    },
    question2: {
      label: 'Question 2',
      type: 'select',
      options: [
        { value: '', label: 'Please select' },
        { value: 'immediately', label: 'Start immediately' },
        { value: '30_days', label: 'Within the next 30 days' },
        { value: '90_days', label: 'Within the next 90 days' },
        { value: 'unsure', label: 'Noch unsure' },
      ],
    },
    phone: {
      label: 'Phone',
      type: 'tel',
      placeholder: '+49 30 1234567',
    },
    question3: {
      label: 'Question 3',
      type: 'radio',
      options: [
        { value: 'under_5k', label: 'Under EUR 5,000/month' },
        { value: '5k_20k', label: '5.000 - 20.000 EUR/Monat' },
        { value: '20k_plus', label: 'Over EUR 20,000/month' },
      ],
    },
  };

  var steps = [
    {
      title: 'Step 1 of 4',
      heading: 'Basics',
      fields: ['name', 'businessType'],
    },
    {
      title: 'Step 2 of 4',
      heading: 'Goals',
      fields: ['question1', 'email'],
    },
    {
      title: 'Step 3 of 4',
      heading: 'Timing',
      fields: ['question2', 'phone'],
    },
    {
      title: 'Step 4 of 4',
      heading: 'Qualification',
      fields: ['question3'],
    },
  ];

  function warn() {
    if (!DEBUG) {
      return;
    }
    var args = Array.prototype.slice.call(arguments);
    args.unshift('[CF MultiStep]');
    console.warn.apply(console, args);
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var form = document.querySelector(config.formSelector);
  if (!form) {
    warn('Form not found for selector', config.formSelector);
    return;
  }

  if (form.dataset.cfmsReady === '1') {
    warn('Kit already initialized on this form.');
    return;
  }
  form.dataset.cfmsReady = '1';

  var mount = document.createElement('div');
  mount.className = 'cfms-root';
  form.prepend(mount);

  function getNativeElements(fieldKey) {
    return Array.prototype.slice.call(
      form.querySelectorAll(config.fieldSelector + '[data-cf-field="' + fieldKey + '"]'),
    );
  }

  function ensureNativeField(fieldKey) {
    var elements = getNativeElements(fieldKey);
    if (elements.length > 0) {
      return elements;
    }

    var generated = document.createElement('input');
    generated.type = 'hidden';
    generated.setAttribute('data-cf-field', fieldKey);
    generated.name = generatedNameMap[fieldKey] || config.generatedFieldPrefix + fieldKey;
    generated.className = 'cfms-generated-hidden';
    form.appendChild(generated);

    warn(
      'Generated hidden field for',
      fieldKey,
      'with name',
      generated.name,
      '- confirm this maps to an existing ClickFunnels custom field.',
    );

    return [generated];
  }

  function dispatchNativeEvents(element) {
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function readNativeValue(fieldKey) {
    var elements = ensureNativeField(fieldKey);
    var radioElements = elements.filter(function (element) {
      return element.type === 'radio';
    });

    if (radioElements.length > 0) {
      var checked = radioElements.find(function (radio) {
        return radio.checked;
      });
      return checked ? checked.value : '';
    }

    var element = elements[0];
    if (element.type === 'checkbox') {
      return element.checked ? '1' : '';
    }

    return element.value || '';
  }

  function writeNativeValue(fieldKey, value) {
    var elements = ensureNativeField(fieldKey);
    var radioElements = elements.filter(function (element) {
      return element.type === 'radio';
    });

    if (radioElements.length > 0) {
      radioElements.forEach(function (radio) {
        radio.checked = String(radio.value) === String(value);
        dispatchNativeEvents(radio);
      });
      return;
    }

    var element = elements[0];
    if (element.type === 'checkbox') {
      element.checked = value === '1' || value === true;
      dispatchNativeEvents(element);
      return;
    }

    element.value = value == null ? '' : String(value);
    dispatchNativeEvents(element);
  }

  var state = {};
  Object.keys(fieldDefinitions).forEach(function (fieldKey) {
    state[fieldKey] = readNativeValue(fieldKey);
  });

  Object.keys(fieldDefinitions).forEach(function (fieldKey) {
    ensureNativeField(fieldKey).forEach(function (element) {
      element.addEventListener('input', function () {
        state[fieldKey] = readNativeValue(fieldKey);
        syncUiField(fieldKey);
      });
      element.addEventListener('change', function () {
        state[fieldKey] = readNativeValue(fieldKey);
        syncUiField(fieldKey);
      });
    });
  });

  Array.prototype.slice.call(form.children).forEach(function (child) {
    if (child === mount) {
      return;
    }
    if (child.getAttribute('data-cfms-keep-visible') === 'true') {
      return;
    }
    child.classList.add('cfms-native-hidden');
  });

  var currentStep = 0;
  var stepErrors = {};
  var isSubmitting = false;

  function validateField(fieldKey, value) {
    var trimmed = String(value || '').trim();

    if (fieldKey === 'name') {
      return trimmed ? '' : 'Name is required.';
    }

    if (fieldKey === 'businessType') {
      return trimmed ? '' : 'Business type is required.';
    }

    if (fieldKey === 'question1') {
      return trimmed ? '' : 'Question 1 is required.';
    }

    if (fieldKey === 'email') {
      if (!trimmed) {
        return 'Email is required.';
      }
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(trimmed) ? '' : 'Please enter a valid email.';
    }

    if (fieldKey === 'question2') {
      return trimmed ? '' : 'Question 2 is required.';
    }

    if (fieldKey === 'phone') {
      if (!trimmed) {
        return 'Phone is required.';
      }
      var digits = trimmed.replace(/\D/g, '');
      return digits.length >= 7 ? '' : 'Phone number must have at least 7 digits.';
    }

    if (fieldKey === 'question3') {
      return trimmed ? '' : 'Question 3 is required.';
    }

    return '';
  }

  function validateStep(stepIndex) {
    var fields = steps[stepIndex].fields;
    var nextErrors = {};

    fields.forEach(function (fieldKey) {
      var error = validateField(fieldKey, state[fieldKey]);
      if (error) {
        nextErrors[fieldKey] = error;
      }
    });

    return nextErrors;
  }

  function syncUiField(fieldKey) {
    var uiElements = mount.querySelectorAll('[data-ui-field="' + fieldKey + '"]');
    if (!uiElements.length) {
      return;
    }

    Array.prototype.slice.call(uiElements).forEach(function (element) {
      var type = element.getAttribute('type');
      if (type === 'radio') {
        element.checked = String(element.value) === String(state[fieldKey] || '');
      } else if (element.tagName === 'SELECT') {
        element.value = state[fieldKey] || '';
      } else {
        element.value = state[fieldKey] || '';
      }
    });
  }

  function renderField(fieldKey) {
    var meta = fieldDefinitions[fieldKey];
    var value = state[fieldKey] || '';
    var error = stepErrors[fieldKey] || '';

    if (meta.type === 'radio') {
      var radioItems = meta.options
        .map(function (option) {
          var checked = String(value) === String(option.value) ? 'checked' : '';
          return (
            '<label class="cfms-radio">' +
            '<input type="radio" data-ui-field="' +
            fieldKey +
            '" name="ui-' +
            fieldKey +
            '" value="' +
            escapeHtml(option.value) +
            '" ' +
            checked +
            ' />' +
            '<span>' +
            escapeHtml(option.label) +
            '</span>' +
            '</label>'
          );
        })
        .join('');

      return (
        '<div>' +
        '<p class="cfms-label">' +
        escapeHtml(meta.label) +
        '</p>' +
        '<div class="cfms-radio-list">' +
        radioItems +
        '</div>' +
        (error ? '<p class="cfms-error">' + escapeHtml(error) + '</p>' : '') +
        '</div>'
      );
    }

    if (meta.type === 'select') {
      var options = meta.options
        .map(function (option) {
          var selected = String(value) === String(option.value) ? 'selected' : '';
          return (
            '<option value="' +
            escapeHtml(option.value) +
            '" ' +
            selected +
            '>' +
            escapeHtml(option.label) +
            '</option>'
          );
        })
        .join('');

      return (
        '<div>' +
        '<label class="cfms-label" for="cfms-' +
        fieldKey +
        '">' +
        escapeHtml(meta.label) +
        '</label>' +
        '<select id="cfms-' +
        fieldKey +
        '" class="cfms-select" data-ui-field="' +
        fieldKey +
        '">' +
        options +
        '</select>' +
        (error ? '<p class="cfms-error">' + escapeHtml(error) + '</p>' : '') +
        '</div>'
      );
    }

    return (
      '<div>' +
      '<label class="cfms-label" for="cfms-' +
      fieldKey +
      '">' +
      escapeHtml(meta.label) +
      '</label>' +
      '<input id="cfms-' +
      fieldKey +
      '" class="cfms-input" type="' +
      escapeHtml(meta.type) +
      '" data-ui-field="' +
      fieldKey +
      '" value="' +
      escapeHtml(value) +
      '" placeholder="' +
      escapeHtml(meta.placeholder || '') +
      '" />' +
      (error ? '<p class="cfms-error">' + escapeHtml(error) + '</p>' : '') +
      '</div>'
    );
  }

  function render() {
    var step = steps[currentStep];
    var progress = ((currentStep + 1) / steps.length) * 100;
    var dots = steps
      .map(function (_, index) {
        var activeClass = index <= currentStep ? 'cfms-dot is-active' : 'cfms-dot';
        return '<span class="' + activeClass + '"></span>';
      })
      .join('');

    var fieldsHtml = step.fields
      .map(function (fieldKey) {
        return renderField(fieldKey);
      })
      .join('');

    var backButton =
      currentStep > 0
        ? '<button class="cfms-btn cfms-btn-back" type="button" data-cfms-action="back">Back</button>'
        : '<span></span>';

    var primaryLabel = currentStep === steps.length - 1 ? 'Submit' : 'Next';
    var primaryAction = currentStep === steps.length - 1 ? 'submit' : 'next';

    mount.innerHTML =
      '<div class="cfms-card">' +
      '<p class="cfms-step-label">' +
      escapeHtml(step.title) +
      '</p>' +
      '<h3 class="cfms-step-title">' +
      escapeHtml(step.heading) +
      '</h3>' +
      '<div class="cfms-progress-track"><div class="cfms-progress-bar" style="width:' +
      progress +
      '%"></div></div>' +
      '<div class="cfms-step-dots">' +
      dots +
      '</div>' +
      '<div class="cfms-grid">' +
      fieldsHtml +
      '</div>' +
      '<div class="cfms-actions">' +
      backButton +
      '<button class="cfms-btn ' +
      (primaryAction === 'submit' ? 'cfms-btn-submit' : 'cfms-btn-next') +
      '" type="button" data-cfms-action="' +
      primaryAction +
      '" ' +
      (isSubmitting ? 'disabled' : '') +
      '>' +
      primaryLabel +
      '</button>' +
      '</div>' +
      '</div>';
  }

  function goNext() {
    stepErrors = validateStep(currentStep);
    if (Object.keys(stepErrors).length > 0) {
      render();
      return;
    }
    currentStep = Math.min(currentStep + 1, steps.length - 1);
    stepErrors = {};
    render();
  }

  function goBack() {
    currentStep = Math.max(currentStep - 1, 0);
    stepErrors = {};
    render();
  }

  function submitNative() {
    stepErrors = validateStep(currentStep);
    if (Object.keys(stepErrors).length > 0) {
      render();
      return;
    }

    if (isSubmitting) {
      return;
    }

    isSubmitting = true;
    render();

    Object.keys(fieldDefinitions).forEach(function (fieldKey) {
      writeNativeValue(fieldKey, state[fieldKey] || '');
    });

    var nativeSubmit =
      form.querySelector(config.nativeSubmitSelector) ||
      form.querySelector('button[type="submit"], input[type="submit"]');

    if (nativeSubmit && typeof nativeSubmit.click === 'function') {
      nativeSubmit.click();
    } else if (typeof form.requestSubmit === 'function') {
      form.requestSubmit();
    } else {
      form.submit();
    }

    window.setTimeout(function () {
      isSubmitting = false;
      render();
    }, config.antiDoubleSubmitMs);
  }

  mount.addEventListener('input', function (event) {
    var target = event.target;
    if (!target || !target.getAttribute) {
      return;
    }

    var fieldKey = target.getAttribute('data-ui-field');
    if (!fieldKey || !fieldDefinitions[fieldKey]) {
      return;
    }

    if (target.type === 'radio') {
      if (target.checked) {
        state[fieldKey] = target.value;
      }
    } else {
      state[fieldKey] = target.value;
    }

    writeNativeValue(fieldKey, state[fieldKey]);

    if (stepErrors[fieldKey]) {
      stepErrors[fieldKey] = '';
      var emptyErrors = Object.keys(stepErrors).every(function (key) {
        return !stepErrors[key];
      });
      if (emptyErrors) {
        stepErrors = {};
      }
      render();
    }
  });

  mount.addEventListener('change', function (event) {
    var target = event.target;
    if (!target || !target.getAttribute) {
      return;
    }

    var fieldKey = target.getAttribute('data-ui-field');
    if (!fieldKey || !fieldDefinitions[fieldKey]) {
      return;
    }

    if (target.type === 'radio') {
      if (target.checked) {
        state[fieldKey] = target.value;
      }
    } else {
      state[fieldKey] = target.value;
    }

    writeNativeValue(fieldKey, state[fieldKey]);
  });

  mount.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.getAttribute) {
      return;
    }

    var action = target.getAttribute('data-cfms-action');
    if (!action) {
      return;
    }

    event.preventDefault();

    if (action === 'next') {
      goNext();
      return;
    }

    if (action === 'back') {
      goBack();
      return;
    }

    if (action === 'submit') {
      submitNative();
    }
  });

  render();
})();`;
