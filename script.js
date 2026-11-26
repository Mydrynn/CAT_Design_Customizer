// Main UI interactions for static mockup controls.
(function () {
  const courseCards = Array.from(document.querySelectorAll('.type-card'));
  const shapeToggle = document.getElementById('shapeToggle');
  const publishDropdown = document.getElementById('publishDropdown');
  const publishButton = document.getElementById('publishButton');
  const toastContainer = document.getElementById('toastContainer');
  const toastTriggers = document.querySelectorAll('[data-toast-trigger="true"]');

  const courseFormat = document.getElementById('courseFormat');

  // Top menu items to hide in Asset mode
  const menuItemsToHide = [
    'Create Course',
    'Adaptive',
    'Knowledge Check',
    'Disclosure',
    'Gamification',
    'Features',
  ];
  const navMenuLinks = Array.from(document.querySelectorAll('.product-nav .tab'));

  function updateTopMenuForAssetMode(isAsset) {
    navMenuLinks.forEach(link => {
      if (menuItemsToHide.includes(link.textContent.trim())) {
        link.classList.toggle('hidden', isAsset);
      }
    });
  }

  // Elements toggled when "Asset" format is selected
  const themeSection = document.getElementById('themeSection');
  const shapeToggleRow = document.getElementById('shapeToggleRow');
  const launchScreenField = document.getElementById('launchScreenField');
  const videoField = document.getElementById('videoField');
  const audioField = document.getElementById('audioField');
  const objectiveField = document.getElementById('objectiveField');
  const courseNotesField = document.getElementById('courseNotesField');
  const courseTagsField = document.getElementById('courseTagsField');
  const customCssField = document.getElementById('customCssField');
  const authorSmeGrid = document.getElementById('authorSmeGrid');
  const mobileReadyLabel = document.getElementById('mobileReadyLabel');
  const mobileReadySelect = document.getElementById('mobileReady');
  const learningFormatField = document.getElementById('learningFormatField');
  const courseProgressionField = document.getElementById('courseProgressionField');
  const linkedCoursesField = document.getElementById('linkedCoursesField');
  const assetDescriptionField = document.getElementById('assetDescriptionField');

  // Asset upload elements
  const assetUploadSection = document.getElementById('assetUploadSection');
  const primaryDropTarget = document.getElementById('primaryDropTarget');
  const primaryDropHint = document.getElementById('primaryDropHint');
  const primaryFileInput = document.getElementById('primaryFileInput');
  const primaryFileName = document.getElementById('primaryFileName');
  const subtitleDropTarget = document.getElementById('subtitleDropTarget');
  const subtitleFileInput = document.getElementById('subtitleFileInput');
  const subtitleFileName = document.getElementById('subtitleFileName');
  const completionButtonField = document.getElementById('completionButtonField');
  const addCompletionButton = document.getElementById('addCompletionButton');
  const completionFields = document.getElementById('completionFields');

  const assetAcceptMap = {
    Video: { accept: '.mp4', hint: 'Supported: .mp4' },
    Audio: { accept: '.mp3', hint: 'Supported: .mp3' },
    Document: { accept: '.doc,.docx,.pdf', hint: 'Supported: .doc, .docx, .pdf' },
  };

  const mobileReadyDefaultOptions = [
    { text: 'Yes', selected: true },
    { text: 'No', selected: false },
  ];
  const assetTypeOptions = [
    { text: '--', selected: true },
    { text: 'Video', selected: false },
    { text: 'Audio', selected: false },
    { text: 'Document', selected: false },
  ];

  function setSelectOptions(selectEl, options) {
    selectEl.innerHTML = '';
    options.forEach(({ text, selected }) => {
      const opt = document.createElement('option');
      opt.textContent = text;
      opt.selected = selected;
      selectEl.appendChild(opt);
    });
  }

  function syncCompletionFields() {
    const shouldShow = Boolean(
      completionFields &&
      completionButtonField &&
      !completionButtonField.classList.contains('hidden') &&
      addCompletionButton &&
      addCompletionButton.checked
    );

    if (completionFields) {
      completionFields.classList.toggle('hidden', !shouldShow);
    }
  }

  function applyAssetMode(isAsset) {
    [themeSection, shapeToggleRow, launchScreenField, videoField, audioField, objectiveField, courseNotesField, courseTagsField, authorSmeGrid].forEach((el) => {
      if (el) el.classList.toggle('hidden', isAsset);
    });

    [learningFormatField, courseProgressionField, linkedCoursesField].forEach((el) => {
      if (el) el.classList.toggle('hidden', isAsset);
    });

    if (mobileReadyLabel) {
      const span = mobileReadyLabel.querySelector('span');
      mobileReadyLabel.textContent = isAsset ? 'Asset Type ' : 'Mobile Ready ';
      if (span) mobileReadyLabel.appendChild(span);
    }

    if (mobileReadySelect) {
      setSelectOptions(mobileReadySelect, isAsset ? assetTypeOptions : mobileReadyDefaultOptions);
    }

    // When leaving Asset mode, always hide the asset-only description field.
    if (!isAsset && assetDescriptionField) {
      assetDescriptionField.classList.add('hidden');
    }
  }

  function updateAssetUpload() {
    const isAsset = courseFormat && courseFormat.value === 'Asset';
    const assetType = mobileReadySelect ? mobileReadySelect.value : '--';

    const hasAssetType = isAsset && assetType !== '--';

    if (assetDescriptionField) {
      assetDescriptionField.classList.toggle('hidden', !hasAssetType);
    }

    if (!hasAssetType) {
      if (assetUploadSection) assetUploadSection.classList.add('hidden');
      if (completionButtonField) completionButtonField.classList.add('hidden');
      if (addCompletionButton) addCompletionButton.checked = false;
      syncCompletionFields();
      return;
    }

    if (assetUploadSection) assetUploadSection.classList.remove('hidden');

    const config = assetAcceptMap[assetType];
    if (config) {
      if (primaryFileInput) primaryFileInput.setAttribute('accept', config.accept);
      if (primaryDropHint) primaryDropHint.textContent = config.hint;
    }

    if (subtitleDropTarget) subtitleDropTarget.classList.toggle('hidden', assetType === 'Document');
    if (completionButtonField) completionButtonField.classList.toggle('hidden', assetType !== 'Document');
    if (assetType !== 'Document' && addCompletionButton) {
      addCompletionButton.checked = false;
    }
    syncCompletionFields();
  }

  function handleDrop(dropTarget, fileInput, fileNameEl, allowedExts) {
    function setFile(file) {
      const dotIndex = file.name.lastIndexOf('.');
      const ext = dotIndex !== -1 ? file.name.slice(dotIndex).toLowerCase() : '';
      if (!ext || !allowedExts().includes(ext)) {
        if (fileNameEl) {
          fileNameEl.textContent = '⚠ Invalid file type: ' + (file.name || 'unknown');
          fileNameEl.classList.remove('hidden');
          fileNameEl.classList.add('drop-error');
        }
        return;
      }
      if (fileNameEl) {
        fileNameEl.textContent = '📄 ' + file.name;
        fileNameEl.classList.remove('hidden');
        fileNameEl.classList.remove('drop-error');
      }
    }

    if (dropTarget) {
      dropTarget.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropTarget.classList.add('drag-over');
      });
      dropTarget.addEventListener('dragleave', () => dropTarget.classList.remove('drag-over'));
      dropTarget.addEventListener('drop', (e) => {
        e.preventDefault();
        dropTarget.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file) setFile(file);
      });
      dropTarget.addEventListener('click', () => fileInput && fileInput.click());
      dropTarget.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (fileInput) fileInput.click();
        }
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        const file = fileInput.files[0];
        if (file) setFile(file);
      });
    }
  }

  handleDrop(
    primaryDropTarget,
    primaryFileInput,
    primaryFileName,
    () => {
      const assetType = mobileReadySelect ? mobileReadySelect.value : '--';
      const config = assetAcceptMap[assetType];
      return config ? config.accept.split(',') : [];
    }
  );

  handleDrop(
    subtitleDropTarget,
    subtitleFileInput,
    subtitleFileName,
    () => ['.vtt', '.srt']
  );

  if (addCompletionButton) {
    addCompletionButton.addEventListener('change', syncCompletionFields);
  }

  if (mobileReadySelect) {
    mobileReadySelect.addEventListener('change', updateAssetUpload);
  }


  if (courseFormat) {
    courseFormat.addEventListener('change', () => {
      const isAsset = courseFormat.value === 'Asset';
      applyAssetMode(isAsset);
      updateAssetUpload();
      updateTopMenuForAssetMode(isAsset);
    });
    // Initial state on load
    updateTopMenuForAssetMode(courseFormat.value === 'Asset');
  }

  courseCards.forEach((card) => {
    card.addEventListener('click', () => {
      courseCards.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      card.classList.add('active');
      card.setAttribute('aria-pressed', 'true');
    });
  });

  if (shapeToggle) {
    shapeToggle.addEventListener('click', () => {
      const isOn = shapeToggle.classList.toggle('on');
      shapeToggle.setAttribute('aria-pressed', String(isOn));
      shapeToggle.setAttribute('aria-label', isOn ? 'Rounded corners enabled' : 'Rounded corners disabled');
      const text = shapeToggle.querySelector('.toggle-text');
      if (text) text.textContent = isOn ? 'Yes' : 'No';
    });
  }

  if (publishButton && publishDropdown) {
    publishButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = publishDropdown.classList.toggle('open');
      publishButton.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (event) => {
      if (!publishDropdown.contains(event.target)) {
        publishDropdown.classList.remove('open');
        publishButton.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        publishDropdown.classList.remove('open');
        publishButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  toastTriggers.forEach((button) => {
    button.addEventListener('click', () => {
      showToast('Mockup only – no data saved.');
    });
  });

  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.remove();
    }, 2400);
  }

  updateAssetUpload();
})();

// Knowledge Check mockup interactions based on the supplied reference videos.
(function () {
  const gettingStartedPage = document.getElementById('main-content');
  const knowledgeCheckPage = document.getElementById('knowledge-check-content');
  const gettingStartedTab = document.querySelector('[data-view="getting-started"]');
  const knowledgeCheckTab = document.querySelector('[data-view="knowledge-check"]');
  const tempInlineKCButton = document.getElementById('tempInlineKCButton');
  const allTabs = Array.from(document.querySelectorAll('.product-nav .tab'));

  const enabledSwitch = document.getElementById('kcEnabledSwitch');
  const enabledContent = document.getElementById('kcEnabledContent');
  const savingOverlay = document.getElementById('kcSavingOverlay');

  const settingsButton = document.getElementById('kcConfigurationButton');
  const settingsModal = document.getElementById('kcSettingsModal');
  const settingsClose = document.getElementById('kcSettingsClose');
  const customizeSwitch = document.getElementById('kcCustomizeSwitch');
  const advancedSettings = document.getElementById('kcAdvancedSettings');
  const randomSwitch = document.getElementById('kcRandomSwitch');
  const poolingSetting = document.getElementById('kcPoolingSetting');
  const poolingSwitch = document.getElementById('kcPoolingSwitch');
  const poolingDetails = document.getElementById('kcPoolingDetails');
  const limitAttemptsSwitch = document.getElementById('kcLimitAttemptsSwitch');
  const retrySetting = document.getElementById('kcRetrySetting');
  const poolCount = document.getElementById('kcPoolCount');

  const addGroupButton = document.getElementById('kcAddGroup');
  const addQuestionButton = document.getElementById('kcAddQuestion');
  const addQuestionBottomButton = document.getElementById('kcAddQuestionBottom');
  const questionGroups = document.getElementById('kcQuestionGroups');
  const questionList = document.getElementById('kcQuestionList');
  const questionCount = document.getElementById('kcQuestionCount');
  const kcTypeSelect = document.getElementById('kcType');
  const kcStepButtons = Array.from(document.querySelectorAll('[data-kc-step]'));
  const kcStepPanels = Array.from(document.querySelectorAll('.kc-step-panel'));

  const questionEditorModal = document.getElementById('kcQuestionEditorModal');
  const questionEditorTitle = document.getElementById('kcQuestionEditorTitle');
  const questionEditorClose = document.getElementById('kcQuestionEditorClose');
  const questionNumberLabel = document.getElementById('kcQuestionNumberLabel');
  const questionText = document.getElementById('kcQuestionText');
  const questionTextValidation = document.getElementById('kcQuestionTextValidation');
  const questionResponseType = document.getElementById('kcQuestionResponseType');
  const likertOptionCountField = document.getElementById('kcLikertOptionCountField');
  const likertOptionCount = document.getElementById('kcLikertOptionCount');
  const correctAnswerHint = document.getElementById('kcCorrectAnswerHint');
  const answerEditorList = document.getElementById('kcAnswerEditorList');
  const foregroundImageSwitch = document.getElementById('kcForegroundImageSwitch');
  const foregroundImageFields = document.getElementById('kcForegroundImageFields');
  const foregroundImageInputs = {
    desktop: document.getElementById('kcDesktopForegroundInput'),
    mobile: document.getElementById('kcMobileForegroundInput'),
  };
  const foregroundDescriptionInput = document.getElementById('kcForegroundDescription');
  const foregroundAltTextInput = document.getElementById('kcForegroundAltText');

  const groupDeleteModal = document.getElementById('kcGroupDeleteModal');
  const groupDeleteCancel = document.getElementById('kcGroupDeleteCancel');
  const groupDeleteConfirm = document.getElementById('kcGroupDeleteConfirm');

  let nextGroupNumber = 1;
  let nextQuestionId = 1;
  let nextAnswerId = 1;
  let nextTopLevelNumber = 1;
  let editingQuestion = null;
  let editingMode = 'add';
  let pendingQuestionGroupDeletion = null;
  let pendingGroupDeleteTrigger = null;
  const questionsById = new Map();

  function setActiveView(view) {
    const showKnowledgeCheck = view === 'knowledge-check';
    if (gettingStartedPage) gettingStartedPage.classList.toggle('hidden', showKnowledgeCheck);
    if (knowledgeCheckPage) knowledgeCheckPage.classList.toggle('hidden', !showKnowledgeCheck);
    allTabs.forEach((tab) => tab.classList.remove('active'));
    const activeTab = showKnowledgeCheck ? knowledgeCheckTab : gettingStartedTab;
    if (activeTab) activeTab.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function setKnowledgeCheckStep(step) {
    kcStepButtons.forEach((button) => {
      const isActive = button.dataset.kcStep === step;
      button.classList.toggle('is-active', isActive);
      if (isActive) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    kcStepPanels.forEach((panel) => {
      panel.classList.toggle('hidden', panel.id !== `kcStep${step[0].toUpperCase()}${step.slice(1)}`);
    });
  }

  kcStepButtons.forEach((button) => {
    button.addEventListener('click', () => setKnowledgeCheckStep(button.dataset.kcStep));
  });

  if (gettingStartedTab) {
    gettingStartedTab.addEventListener('click', (event) => {
      event.preventDefault();
      setActiveView('getting-started');
    });
  }

  if (knowledgeCheckTab) {
    knowledgeCheckTab.addEventListener('click', (event) => {
      event.preventDefault();
      setActiveView('knowledge-check');
    });
  }

  function switchIsOn(button) {
    return Boolean(button && button.dataset.state === 'on');
  }

  function setSwitch(button, isOn) {
    if (!button) return;
    button.dataset.state = isOn ? 'on' : 'off';
    button.classList.toggle('is-on', isOn);
    button.setAttribute('aria-pressed', String(isOn));
    const text = button.querySelector('.kc-switch-text');
    if (text) text.textContent = isOn ? 'Yes' : 'No';
  }

  function bindSimpleSwitch(button, onChange) {
    if (!button) return;
    button.addEventListener('click', () => {
      const nextState = !switchIsOn(button);
      setSwitch(button, nextState);
      if (onChange) onChange(nextState);
    });
  }

  function showSaving(callback) {
    if (savingOverlay) savingOverlay.classList.remove('hidden');
    window.setTimeout(() => {
      if (savingOverlay) savingOverlay.classList.add('hidden');
      if (callback) callback();
    }, 650);
  }

  function enableKnowledgeCheck() {
    showSaving(() => {
      setSwitch(enabledSwitch, true);
      if (enabledContent) enabledContent.classList.remove('hidden');
    });
  }

  if (tempInlineKCButton) {
    tempInlineKCButton.addEventListener('click', () => {
      setActiveView('knowledge-check');
      setKnowledgeCheckStep('questions');
      if (kcTypeSelect) kcTypeSelect.value = 'Inline';
      updateAddQuestionVisibility();
      if (switchIsOn(enabledSwitch)) {
        if (enabledContent) enabledContent.classList.remove('hidden');
      } else {
        enableKnowledgeCheck();
      }
    });
  }

  if (enabledSwitch) {
    enabledSwitch.addEventListener('click', () => {
      if (switchIsOn(enabledSwitch)) {
        showSaving(() => {
          setSwitch(enabledSwitch, false);
          if (enabledContent) enabledContent.classList.add('hidden');
        });
        return;
      }
      enableKnowledgeCheck();
    });
  }

  function anyModalOpen() {
    return [settingsModal, questionEditorModal, groupDeleteModal].some((modal) => modal && !modal.classList.contains('hidden'));
  }

  function syncBodyModalClass() {
    document.body.classList.toggle('kc-modal-open', anyModalOpen());
  }

  function openSettings() {
    if (!settingsModal) return;
    settingsModal.classList.remove('hidden');
    syncBodyModalClass();
    if (settingsClose) settingsClose.focus();
  }

  function closeSettings() {
    if (!settingsModal) return;
    settingsModal.classList.add('hidden');
    syncBodyModalClass();
    if (settingsButton) settingsButton.focus();
  }

  if (settingsButton) settingsButton.addEventListener('click', openSettings);
  if (settingsClose) settingsClose.addEventListener('click', closeSettings);
  if (settingsModal) {
    settingsModal.addEventListener('click', (event) => {
      if (event.target === settingsModal) closeSettings();
    });
  }

  bindSimpleSwitch(customizeSwitch, (isOn) => {
    if (advancedSettings) advancedSettings.classList.toggle('hidden', !isOn);
  });
  bindSimpleSwitch(randomSwitch, (isOn) => {
    if (poolingSetting) poolingSetting.classList.toggle('hidden', !isOn);
    if (!isOn) {
      setSwitch(poolingSwitch, false);
      if (poolingDetails) poolingDetails.classList.add('hidden');
    }
  });
  bindSimpleSwitch(poolingSwitch, (isOn) => {
    if (poolingDetails) poolingDetails.classList.toggle('hidden', !isOn);
  });
  bindSimpleSwitch(limitAttemptsSwitch, (isOn) => {
    if (retrySetting) retrySetting.classList.toggle('hidden', !isOn);
  });

  document.querySelectorAll('#kcSettingsModal .kc-switch').forEach((button) => {
    if ([customizeSwitch, randomSwitch, poolingSwitch, limitAttemptsSwitch].includes(button)) return;
    bindSimpleSwitch(button);
  });

  if (poolCount) {
    poolCount.addEventListener('input', () => {
      const parsed = Number(poolCount.value);
      if (Number.isNaN(parsed)) return;
      if (parsed < 1) poolCount.value = 1;
      if (parsed > 99) poolCount.value = 99;
    });
  }

  function createAnswerData() {
    return {
      id: nextAnswerId++,
      text: '',
      isCorrect: false,
      expanded: true,
      children: [],
    };
  }

  function createQuestionData(parentQuestion = null, parentAnswer = null) {
    let path;
    if (parentQuestion) {
      parentQuestion.childSerial = (parentQuestion.childSerial || 0) + 1;
      path = parentQuestion.path.concat(parentQuestion.childSerial);
    } else {
      path = [nextTopLevelNumber++];
    }

    const question = {
      id: nextQuestionId++,
      path,
      text: '',
      responseType: 'single',
      likertOptionCount: 3,
      answers: [createAnswerData()],
      foregroundEnabled: false,
      foregroundDescription: '',
      foregroundAltText: '',
      foregroundImages: {
        desktop: { file: null, previewUrl: '' },
        mobile: { file: null, previewUrl: '' },
      },
      expanded: false,
      childSerial: 0,
      parentQuestion,
      parentAnswer,
      dom: null,
    };
    questionsById.set(question.id, question);
    return question;
  }

  function questionIsValid(question) {
    const hasCorrectAnswer = question.responseType === 'likert' || question.answers.some((answer) => answer.isCorrect);
    return Boolean(
      question.text.trim() &&
      question.answers.length &&
      question.answers.every((answer) => answer.text.trim()) &&
      hasCorrectAnswer
    );
  }

  function updateQuestionCount() {
    if (!questionCount) return;
    const total = questionsById.size;
    questionCount.textContent = `${total} ${total === 1 ? 'Question' : 'Questions'}`;
  }

  function closeAllQuestionMenus(exceptMenu = null) {
    document.querySelectorAll('.kc-popover-menu').forEach((menu) => {
      if (menu !== exceptMenu) menu.classList.add('hidden');
    });
  }

  function makePopoverItem(label, className, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className || '';
    button.textContent = label;
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      closeAllQuestionMenus();
      action();
    });
    return button;
  }

  function removeQuestionData(question) {
    question.answers.forEach((answer) => {
      answer.children.slice().forEach(removeQuestionData);
    });
    Object.values(question.foregroundImages).forEach((image) => {
      if (image.previewUrl) URL.revokeObjectURL(image.previewUrl);
    });
    questionsById.delete(question.id);
  }

  function deleteQuestion(question) {
    const parentQuestion = question.parentQuestion;
    if (question.parentAnswer) {
      const siblings = question.parentAnswer.children;
      const index = siblings.indexOf(question);
      if (index !== -1) siblings.splice(index, 1);
      removeQuestionData(question);
      if (parentQuestion) renderQuestionCard(parentQuestion, Boolean(parentQuestion.parentAnswer));
    } else {
      removeQuestionData(question);
      if (question.dom) question.dom.remove();
    }
    updateQuestionCount();
  }

  function deleteAnswer(question, answer) {
    if (question.responseType === 'likert') return;
    answer.children.slice().forEach(removeQuestionData);
    const index = question.answers.indexOf(answer);
    if (index !== -1) question.answers.splice(index, 1);
    if (question.answers.length === 0) question.answers.push(createAnswerData());
    renderQuestionCard(question, Boolean(question.parentAnswer));
    if (editingQuestion === question) renderAnswerEditor();
    updateQuestionCount();
  }

  function addFollowUpQuestion(question, answer) {
    const child = createQuestionData(question, answer);
    answer.children.push(child);
    answer.expanded = true;
    question.expanded = true;
    renderQuestionCard(question, Boolean(question.parentAnswer));
    updateQuestionCount();
    openQuestionEditor(child, 'add');
  }

  function makeQuestionMenu(question) {
    const wrapper = document.createElement('div');
    wrapper.className = 'kc-menu-wrap';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'kc-tree-menu-trigger';
    trigger.setAttribute('aria-label', `Options for ${question.text || 'question'}`);
    trigger.textContent = '···';
    const menu = document.createElement('div');
    menu.className = 'kc-popover-menu hidden';
    menu.append(
      makePopoverItem('✎  Edit', 'kc-menu-edit', () => openQuestionEditor(question, 'edit')),
      makePopoverItem('▢  Delete', 'kc-menu-delete', () => deleteQuestion(question))
    );
    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const opening = menu.classList.contains('hidden');
      closeAllQuestionMenus(menu);
      menu.classList.toggle('hidden', !opening);
    });
    wrapper.append(trigger, menu);
    return wrapper;
  }

  function makeAnswerMenu(question, answer) {
    const wrapper = document.createElement('div');
    wrapper.className = 'kc-menu-wrap';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'kc-tree-menu-trigger';
    trigger.setAttribute('aria-label', `Options for ${answer.text || 'answer option'}`);
    trigger.textContent = '···';
    const menu = document.createElement('div');
    menu.className = 'kc-popover-menu hidden';
    menu.append(
      makePopoverItem('↪  Add Follow Up Question', 'kc-menu-follow-up', () => addFollowUpQuestion(question, answer)),
      makePopoverItem('▢  Delete', 'kc-menu-delete', () => deleteAnswer(question, answer))
    );
    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const opening = menu.classList.contains('hidden');
      closeAllQuestionMenus(menu);
      menu.classList.toggle('hidden', !opening);
    });
    wrapper.append(trigger, menu);
    return wrapper;
  }

  function renderQuestionCard(question, nested = false) {
    let card = question.dom;
    if (!card) {
      card = document.createElement('article');
      question.dom = card;
    }
    card.className = `kc-question-card kc-tree-question${nested ? ' is-nested' : ' is-top-level'}`;
    card.classList.toggle('is-invalid', !questionIsValid(question));
    card.dataset.questionId = String(question.id);
    card.innerHTML = '';

    const summary = document.createElement('div');
    summary.className = 'kc-question-card-heading kc-tree-question-summary';

    const number = document.createElement('span');
    number.className = 'kc-question-number';
    number.textContent = nested ? question.path.join('.') : `${question.path[0]}.`;
    summary.append(number);

    if (!nested) {
      const handle = document.createElement('span');
      handle.className = 'kc-question-handle';
      handle.setAttribute('aria-hidden', 'true');
      handle.textContent = '⋮⋮';
      handle.draggable = true;
      handle.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('text/plain', String(question.id));
        event.dataTransfer.effectAllowed = 'move';
        card.classList.add('is-dragging');
      });
      handle.addEventListener('dragend', () => card.classList.remove('is-dragging'));
      summary.append(handle);
    }

    const title = document.createElement('span');
    title.className = 'kc-question-heading-text';
    title.textContent = question.text.trim() || 'New Question';

    const warning = document.createElement('span');
    warning.className = 'kc-question-warning';
    warning.textContent = '▲';
    warning.title = 'Please fill all mandatory fields';
    warning.classList.toggle('hidden', questionIsValid(question));

    const caret = document.createElement('button');
    caret.type = 'button';
    caret.className = 'kc-question-caret';
    caret.setAttribute('aria-label', question.expanded ? 'Collapse question' : 'Expand question');
    caret.setAttribute('aria-expanded', String(question.expanded));
    caret.textContent = question.expanded ? '▴' : '▾';
    caret.addEventListener('click', (event) => {
      event.stopPropagation();
      question.expanded = !question.expanded;
      renderQuestionCard(question, nested);
    });

    summary.append(title, warning);
    if (!nested && !questionIsValid(question)) {
      const requiredMessage = document.createElement('span');
      requiredMessage.className = 'kc-question-required-message';
      requiredMessage.textContent = 'Please fill mandatory fields';
      summary.append(requiredMessage);
    }
    summary.append(caret, makeQuestionMenu(question));
    card.append(summary);

    if (question.expanded) {
      const body = document.createElement('div');
      body.className = 'kc-question-tree-body';

      question.answers.forEach((answer) => {
        const answerBlock = document.createElement('div');
        answerBlock.className = 'kc-tree-answer';

        const row = document.createElement('div');
        row.className = 'kc-tree-answer-row';

        if (answer.children.length) {
          const toggle = document.createElement('button');
          toggle.type = 'button';
          toggle.className = 'kc-branch-toggle';
          toggle.setAttribute('aria-label', answer.expanded ? 'Collapse follow-up questions' : 'Expand follow-up questions');
          toggle.textContent = answer.expanded ? '−' : '+';
          toggle.addEventListener('click', (event) => {
            event.stopPropagation();
            answer.expanded = !answer.expanded;
            renderQuestionCard(question, nested);
          });
          row.append(toggle);
        } else {
          const dot = document.createElement('span');
          dot.className = 'kc-branch-dot';
          row.append(dot);
        }

        const answerText = document.createElement('span');
        answerText.className = 'kc-tree-answer-text';
        answerText.textContent = answer.text.trim() || 'New Answer Option';
        if (answer.isCorrect) {
          const correct = document.createElement('span');
          correct.className = 'kc-correct-pill';
          correct.textContent = 'Correct';
          answerText.append(' ', correct);
        }
        row.append(answerText, makeAnswerMenu(question, answer));
        answerBlock.append(row);

        if (answer.children.length && answer.expanded) {
          const branchChildren = document.createElement('div');
          branchChildren.className = 'kc-answer-branches';
          answer.children.forEach((child) => {
            renderQuestionCard(child, true);
            branchChildren.append(child.dom);
          });
          answerBlock.append(branchChildren);
        }
        body.append(answerBlock);
      });
      card.append(body);
    }

    return card;
  }

  function refreshQuestionHeader(question) {
    if (!question.dom) return;
    const title = question.dom.querySelector(':scope > .kc-tree-question-summary .kc-question-heading-text');
    const warning = question.dom.querySelector(':scope > .kc-tree-question-summary .kc-question-warning');
    if (title) title.textContent = question.text.trim() || 'New Question';
    const valid = questionIsValid(question);
    if (warning) warning.classList.toggle('hidden', valid);
    question.dom.classList.toggle('is-invalid', !valid);
    const existingMessage = question.dom.querySelector(':scope > .kc-tree-question-summary .kc-question-required-message');
    if (existingMessage && valid) existingMessage.remove();
    if (!existingMessage && !valid && !question.parentAnswer) {
      renderQuestionCard(question, false);
    }
  }

  function refreshQuestionBody(question) {
    renderQuestionCard(question, Boolean(question.parentAnswer));
  }

  function renderAnswerEditor() {
    if (!answerEditorList || !editingQuestion) return;
    const question = editingQuestion;
    const isLikert = question.responseType === 'likert';
    if (likertOptionCountField) likertOptionCountField.classList.toggle('hidden', !isLikert);
    if (correctAnswerHint) {
      correctAnswerHint.textContent = question.responseType === 'single'
        ? 'Check one option to mark it as correct.'
        : 'Check one or more answer options to mark them as correct';
      correctAnswerHint.classList.toggle('hidden', isLikert);
    }
    answerEditorList.innerHTML = '';

    question.answers.forEach((answer, index) => {
      const row = document.createElement('div');
      row.className = `kc-answer-editor-row${isLikert ? ' is-likert' : ''}`;
      row.dataset.answerId = String(answer.id);
      row.draggable = true;

      const letter = document.createElement('span');
      letter.className = 'kc-answer-letter';
      letter.textContent = String.fromCharCode(97 + index);

      const handle = document.createElement('span');
      handle.className = 'kc-answer-drag-handle';
      handle.setAttribute('aria-hidden', 'true');
      handle.textContent = '⋮⋮';

      let correct = null;
      if (!isLikert) {
        correct = document.createElement('input');
        correct.type = question.responseType === 'single' ? 'radio' : 'checkbox';
        correct.className = 'kc-answer-correct';
        correct.name = `kcQuestion${question.id}CorrectAnswer`;
        correct.checked = answer.isCorrect;
        correct.classList.toggle('is-invalid', !question.answers.some((item) => item.isCorrect));
        correct.setAttribute('aria-label', `Set answer option ${index + 1} as correct`);
        correct.addEventListener('change', () => {
          if (question.responseType === 'single' && correct.checked) {
            question.answers.forEach((otherAnswer) => {
              if (otherAnswer !== answer) otherAnswer.isCorrect = false;
            });
          }
          answer.isCorrect = correct.checked;
          const hasCorrectAnswer = question.answers.some((item) => item.isCorrect);
          answerEditorList.querySelectorAll('.kc-answer-correct').forEach((input) => {
            input.classList.toggle('is-invalid', !hasCorrectAnswer);
          });
          refreshQuestionBody(question);
        });
      }

      const field = document.createElement('div');
      field.className = 'kc-answer-input-wrap';
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'kc-answer-editor-input';
      input.placeholder = 'Enter answer option here';
      input.value = answer.text;
      input.classList.toggle('is-invalid', !answer.text.trim());

      const validation = document.createElement('p');
      validation.className = 'kc-validation-message';
      validation.textContent = 'Answer option is required';
      validation.classList.toggle('hidden', Boolean(answer.text.trim()));
      field.append(input, validation);

      const isLast = index === question.answers.length - 1;
      let action = null;
      if (!isLikert) {
        action = document.createElement('button');
        action.type = 'button';
        action.className = isLast ? 'kc-answer-add-row' : 'kc-answer-remove-row';
        action.textContent = isLast ? '+' : '×';
        action.setAttribute('aria-label', isLast ? 'Add answer option' : `Delete answer option ${index + 1}`);
        if (isLast) {
          action.disabled = !answer.text.trim();
          action.addEventListener('click', () => {
            if (!answer.text.trim()) return;
            question.answers.push(createAnswerData());
            renderAnswerEditor();
            refreshQuestionBody(question);
            const inputs = answerEditorList.querySelectorAll('.kc-answer-editor-input');
            if (inputs.length) inputs[inputs.length - 1].focus();
          });
        } else {
          action.addEventListener('click', () => deleteAnswer(question, answer));
        }
      }

      input.addEventListener('input', () => {
        answer.text = input.value;
        const valid = Boolean(answer.text.trim());
        input.classList.toggle('is-invalid', !valid);
        validation.classList.toggle('hidden', valid);
        if (isLast && action) action.disabled = !valid;
        refreshQuestionBody(question);
      });

      row.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('application/x-kc-answer', String(answer.id));
        event.dataTransfer.effectAllowed = 'move';
        row.classList.add('is-dragging');
      });
      row.addEventListener('dragend', () => row.classList.remove('is-dragging'));
      row.addEventListener('dragover', (event) => {
        if (!Array.from(event.dataTransfer.types).includes('application/x-kc-answer')) return;
        event.preventDefault();
      });
      row.addEventListener('drop', (event) => {
        const sourceId = Number(event.dataTransfer.getData('application/x-kc-answer'));
        if (!sourceId || sourceId === answer.id) return;
        event.preventDefault();
        const sourceIndex = question.answers.findIndex((item) => item.id === sourceId);
        const targetIndex = question.answers.findIndex((item) => item.id === answer.id);
        if (sourceIndex < 0 || targetIndex < 0) return;
        const [moved] = question.answers.splice(sourceIndex, 1);
        question.answers.splice(targetIndex, 0, moved);
        renderAnswerEditor();
        refreshQuestionBody(question);
      });

      row.append(letter, handle);
      if (correct) row.append(correct);
      row.append(field);
      if (action) row.append(action);
      answerEditorList.append(row);
    });
  }

  function syncQuestionTextValidation() {
    if (!editingQuestion || !questionText || !questionTextValidation) return;
    const valid = Boolean(editingQuestion.text.trim());
    questionText.classList.toggle('is-invalid', !valid);
    questionTextValidation.classList.toggle('hidden', valid);
  }

  function renderForegroundImageSlot(slotName) {
    if (!editingQuestion) return;
    const slot = document.querySelector(`[data-foreground-slot="${slotName}"]`);
    if (!slot) return;
    const image = editingQuestion.foregroundImages[slotName];
    const preview = slot.querySelector('.kc-foreground-image-preview');
    const icon = slot.querySelector('span');
    const label = slot.querySelector('small');
    const hasImage = Boolean(image && image.previewUrl);

    if (preview) {
      preview.classList.toggle('hidden', !hasImage);
      if (hasImage) preview.src = image.previewUrl;
      else preview.removeAttribute('src');
    }
    if (icon) icon.classList.toggle('hidden', hasImage);
    if (label) label.textContent = hasImage ? image.file.name : 'Choose image';
    slot.setAttribute('aria-label', `Choose ${slotName} foreground image`);
  }

  Object.entries(foregroundImageInputs).forEach(([slotName, input]) => {
    const slot = document.querySelector(`[data-foreground-slot="${slotName}"]`);
    if (slot && input) {
      slot.addEventListener('click', () => input.click());
      input.addEventListener('change', () => {
        const file = input.files && input.files[0];
        if (!editingQuestion || !file || !file.type.startsWith('image/')) return;
        const image = editingQuestion.foregroundImages[slotName];
        if (image.previewUrl) URL.revokeObjectURL(image.previewUrl);
        image.file = file;
        image.previewUrl = URL.createObjectURL(file);
        renderForegroundImageSlot(slotName);
      });
    }
  });

  if (foregroundImageSwitch) {
    foregroundImageSwitch.addEventListener('click', () => {
      if (!editingQuestion) return;
      editingQuestion.foregroundEnabled = !switchIsOn(foregroundImageSwitch);
      setSwitch(foregroundImageSwitch, editingQuestion.foregroundEnabled);
      if (foregroundImageFields) foregroundImageFields.classList.toggle('hidden', !editingQuestion.foregroundEnabled);
    });
  }

  if (foregroundDescriptionInput) {
    foregroundDescriptionInput.addEventListener('input', () => {
      if (editingQuestion) editingQuestion.foregroundDescription = foregroundDescriptionInput.value;
    });
  }

  if (foregroundAltTextInput) {
    foregroundAltTextInput.addEventListener('input', () => {
      if (editingQuestion) editingQuestion.foregroundAltText = foregroundAltTextInput.value;
    });
  }

  function openQuestionEditor(question, mode = 'add') {
    if (!questionEditorModal) return;
    editingQuestion = question;
    editingMode = mode;
    if (questionEditorTitle) questionEditorTitle.textContent = mode === 'edit' ? 'Edit Question' : 'Add Question';
    if (questionNumberLabel) questionNumberLabel.textContent = `Question Number ${question.path.join('.')}`;
    if (questionText) questionText.value = question.text;
    if (questionResponseType) questionResponseType.value = question.responseType;
    if (likertOptionCount) likertOptionCount.value = String(question.likertOptionCount);
    if (foregroundDescriptionInput) foregroundDescriptionInput.value = question.foregroundDescription;
    if (foregroundAltTextInput) foregroundAltTextInput.value = question.foregroundAltText;
    setSwitch(foregroundImageSwitch, question.foregroundEnabled);
    if (foregroundImageFields) foregroundImageFields.classList.toggle('hidden', !question.foregroundEnabled);
    Object.entries(foregroundImageInputs).forEach(([slotName, input]) => {
      if (input) input.value = '';
      renderForegroundImageSlot(slotName);
    });
    syncQuestionTextValidation();
    renderAnswerEditor();
    questionEditorModal.classList.remove('hidden');
    syncBodyModalClass();
    window.setTimeout(() => questionText && questionText.focus(), 0);
  }

  function closeQuestionEditor() {
    if (!questionEditorModal) return;
    questionEditorModal.classList.add('hidden');
    if (editingQuestion) renderQuestionCard(editingQuestion, Boolean(editingQuestion.parentAnswer));
    editingQuestion = null;
    syncBodyModalClass();
  }

  if (questionEditorClose) questionEditorClose.addEventListener('click', closeQuestionEditor);
  if (questionEditorModal) {
    questionEditorModal.addEventListener('click', (event) => {
      if (event.target === questionEditorModal) closeQuestionEditor();
    });
  }

  if (questionText) {
    questionText.addEventListener('input', () => {
      if (!editingQuestion) return;
      editingQuestion.text = questionText.value;
      syncQuestionTextValidation();
      refreshQuestionHeader(editingQuestion);
    });
  }

  if (questionResponseType) {
    questionResponseType.addEventListener('change', () => {
      if (!editingQuestion) return;
      editingQuestion.responseType = questionResponseType.value;
      if (editingQuestion.responseType === 'single') {
        let hasCorrectAnswer = false;
        editingQuestion.answers.forEach((answer) => {
          if (!answer.isCorrect) return;
          if (hasCorrectAnswer) answer.isCorrect = false;
          else hasCorrectAnswer = true;
        });
      } else if (editingQuestion.responseType === 'likert') {
        editingQuestion.answers.forEach((answer) => {
          answer.isCorrect = false;
        });
        resizeLikertAnswerOptions(editingQuestion);
      }
      renderAnswerEditor();
      refreshQuestionBody(editingQuestion);
    });
  }

  function resizeLikertAnswerOptions(question) {
    const targetCount = Number(question.likertOptionCount);
    if (![3, 5, 7].includes(targetCount)) return;
    question.answers.slice(targetCount).forEach((answer) => {
      answer.children.slice().forEach(removeQuestionData);
    });
    question.answers = question.answers.slice(0, targetCount);
    while (question.answers.length < targetCount) question.answers.push(createAnswerData());
  }

  if (likertOptionCount) {
    likertOptionCount.addEventListener('change', () => {
      if (!editingQuestion || editingQuestion.responseType !== 'likert') return;
      editingQuestion.likertOptionCount = Number(likertOptionCount.value);
      resizeLikertAnswerOptions(editingQuestion);
      renderAnswerEditor();
      refreshQuestionBody(editingQuestion);
    });
  }

  function addTopLevelQuestion() {
    if (!questionList) return;
    const question = createQuestionData();
    const card = renderQuestionCard(question, false);
    questionList.append(card);
    updateQuestionCount();
    openQuestionEditor(question, 'add');
  }

  [addQuestionButton, addQuestionBottomButton].forEach((button) => {
    if (button) button.addEventListener('click', addTopLevelQuestion);
  });

  function bindQuestionDropZone(dropZone) {
    if (!dropZone) return;
    dropZone.addEventListener('dragover', (event) => {
      if (!Array.from(event.dataTransfer.types).includes('text/plain')) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      dropZone.classList.add('is-drag-over');
    });
    dropZone.addEventListener('dragleave', (event) => {
      if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove('is-drag-over');
    });
    dropZone.addEventListener('drop', (event) => {
      if (!Array.from(event.dataTransfer.types).includes('text/plain')) return;
      event.preventDefault();
      dropZone.classList.remove('is-drag-over');
      const questionId = Number(event.dataTransfer.getData('text/plain'));
      const question = questionsById.get(questionId);
      if (!question || question.parentAnswer || !question.dom) return;
      const target = event.target.closest('.kc-question-card.is-top-level');
      if (target && target !== question.dom && target.parentElement === dropZone) {
        const bounds = target.getBoundingClientRect();
        const after = event.clientY > bounds.top + bounds.height / 2;
        dropZone.insertBefore(question.dom, after ? target.nextSibling : target);
      } else {
        dropZone.append(question.dom);
      }
    });
  }

  bindQuestionDropZone(questionList);

  function closeGroupDeleteModal(restoreFocus = true) {
    if (groupDeleteModal) groupDeleteModal.classList.add('hidden');
    const focusTarget = pendingGroupDeleteTrigger && pendingGroupDeleteTrigger.isConnected
      ? pendingGroupDeleteTrigger
      : addGroupButton;
    pendingQuestionGroupDeletion = null;
    pendingGroupDeleteTrigger = null;
    syncBodyModalClass();
    if (restoreFocus && focusTarget && !focusTarget.classList.contains('hidden')) focusTarget.focus();
  }

  function removeQuestionGroup(group) {
    const groupQuestions = group.querySelector('.kc-group-question-list');
    if (groupQuestions && questionList) {
      Array.from(groupQuestions.children).forEach((questionCard) => questionList.append(questionCard));
    }
    group.remove();
  }

  if (groupDeleteCancel) groupDeleteCancel.addEventListener('click', () => closeGroupDeleteModal());
  if (groupDeleteConfirm) {
    groupDeleteConfirm.addEventListener('click', () => {
      const group = pendingQuestionGroupDeletion;
      closeGroupDeleteModal(false);
      if (group && group.isConnected) removeQuestionGroup(group);
      if (addGroupButton && !addGroupButton.classList.contains('hidden')) addGroupButton.focus();
    });
  }
  if (groupDeleteModal) {
    groupDeleteModal.addEventListener('click', (event) => {
      if (event.target === groupDeleteModal) closeGroupDeleteModal();
    });
  }

  function createQuestionGroup(groupNumber) {
    const group = document.createElement('section');
    group.className = 'kc-question-group';
    const header = document.createElement('div');
    header.className = 'kc-question-group-header';
    const groupName = document.createElement('input');
    groupName.className = 'kc-question-group-name';
    groupName.type = 'text';
    groupName.value = `Group ${groupNumber}`;
    groupName.setAttribute('aria-label', `Group ${groupNumber} name`);
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'kc-delete-group';
    deleteButton.textContent = '×';
    deleteButton.setAttribute('aria-label', `Delete Group ${groupNumber}`);
    const groupQuestions = document.createElement('div');
    groupQuestions.className = 'kc-group-question-list';
    groupQuestions.setAttribute('aria-label', `Questions in Group ${groupNumber}`);
    groupName.addEventListener('input', () => {
      const currentName = groupName.value || 'group';
      groupName.setAttribute('aria-label', `${currentName} name`);
      deleteButton.setAttribute('aria-label', `Delete ${currentName}`);
      groupQuestions.setAttribute('aria-label', `Questions in ${currentName}`);
    });
    deleteButton.addEventListener('click', () => {
      if (groupQuestions.children.length === 0) {
        removeQuestionGroup(group);
        return;
      }
      pendingQuestionGroupDeletion = group;
      pendingGroupDeleteTrigger = deleteButton;
      if (groupDeleteModal) {
        groupDeleteModal.classList.remove('hidden');
        syncBodyModalClass();
        if (groupDeleteCancel) groupDeleteCancel.focus();
      }
    });
    header.append(groupName, deleteButton);
    group.append(header, groupQuestions);
    bindQuestionDropZone(groupQuestions);
    return { group, groupName };
  }

  if (addGroupButton && questionGroups) {
    addGroupButton.addEventListener('click', () => {
      const newGroup = createQuestionGroup(nextGroupNumber++);
      questionGroups.append(newGroup.group);
      newGroup.groupName.focus();
      newGroup.groupName.select();
    });
  }

  function updateAddQuestionVisibility() {
    const showInlineControls = Boolean(kcTypeSelect && kcTypeSelect.value === 'Inline');
    [addQuestionButton, addQuestionBottomButton, addGroupButton].forEach((button) => {
      if (button) button.classList.toggle('hidden', !showInlineControls);
    });
  }

  if (kcTypeSelect) {
    kcTypeSelect.addEventListener('change', updateAddQuestionVisibility);
    updateAddQuestionVisibility();
  }

  document.querySelectorAll('[data-kc-upload]').forEach((button) => {
    button.addEventListener('click', () => {
      const kind = button.dataset.kcUpload === 'portrait' ? 'portrait' : 'landscape';
      const label = button.querySelector('small');
      if (label) label.textContent = `Mock ${kind} image selected`;
    });
  });

  document.addEventListener('click', () => closeAllQuestionMenus());
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (questionEditorModal && !questionEditorModal.classList.contains('hidden')) {
      closeQuestionEditor();
    } else if (groupDeleteModal && !groupDeleteModal.classList.contains('hidden')) {
      closeGroupDeleteModal();
    } else if (settingsModal && !settingsModal.classList.contains('hidden')) {
      closeSettings();
    } else {
      closeAllQuestionMenus();
    }
  });
})();
