"use strict";

const storageKey = "schulungsplaner.schulungen";
const nextTrainingButton = document.querySelector("#open-next-training");
const emptyNextTraining = document.querySelector("#empty-next-training");
const nextTrainingTitle = document.querySelector("#next-training-title");
const nextTrainingTime = document.querySelector("#next-training-time");
const nextTrainingPlace = document.querySelector("#next-training-place");
const nextTrainingActionLabel = document.querySelector("#next-training-action-label");
const confirmationCount = document.querySelector("#confirmation-count");
const confirmationTotal = document.querySelector("#confirmation-total");
const trainingList = document.querySelector("#training-list");
const emptyTrainings = document.querySelector("#empty-trainings");
const emptyDetail = document.querySelector("#empty-detail");
const trainingDetail = document.querySelector("#training-detail");
const detailHeading = document.querySelector("#detail-heading");
const trainingTime = document.querySelector("#training-time");
const trainingPlace = document.querySelector("#training-place");
const storageError = document.querySelector("#storage-error");
const editor = document.querySelector("#editor");
const editorForm = document.querySelector("#editor-form");
const editorFields = document.querySelector("#editor-fields");
const editorError = document.querySelector("#editor-error");
const recordTemplate = document.querySelector("#record");

const recordTypes = {
  participant: {
    collection: "participants",
    list: document.querySelector("#participant-list"),
    empty: document.querySelector("#empty-participants"),
    heading: document.querySelector("#participants-heading"),
    addTitle: "Person hinzufügen",
    editTitle: "Person bearbeiten",
  },
  contact: {
    collection: "contacts",
    list: document.querySelector("#contact-list"),
    empty: document.querySelector("#empty-contacts"),
    heading: document.querySelector("#contacts-heading"),
    addTitle: "Kontakt hinzufügen",
    editTitle: "Kontakt bearbeiten",
  },
};

const contactLabels = {
  organization: "Organisation",
  email: "E-Mail-Adresse",
  phone: "Telefonnummer",
  note: "Notiz",
};

let storedValue = null;
let trainings = [];
let selectedIndex = null;
let nextTrainingIndex = null;
let nextTrainingTimer;
let submitEditor;
let savedFocus;

function showError(element, message) {
  element.textContent = message;
  element.hidden = !message;
}

try {
  storedValue = localStorage.getItem(storageKey);
  if (storedValue !== null) {
    const savedTrainings = JSON.parse(storedValue);
    if (!Array.isArray(savedTrainings)) {
      throw new Error("Ungültige Schulungsliste");
    }
    trainings = savedTrainings;
  }
} catch {
  showError(storageError, "Die gespeicherten Schulungen konnten nicht geladen werden.");
  document.querySelector("#add-training").disabled = true;
}

function saveTrainings(nextTrainings, errorElement = storageError) {
  try {
    if (localStorage.getItem(storageKey) !== storedValue) {
      showError(errorElement, "Die gespeicherten Daten wurden geändert. Lade die Seite neu, um den aktuellen Stand zu sehen.");
      return false;
    }
    const nextValue = JSON.stringify(nextTrainings);
    localStorage.setItem(storageKey, nextValue);
    storedValue = nextValue;
  } catch {
    showError(errorElement, "Die Änderungen konnten im Browser nicht gespeichert werden.");
    return false;
  }
  trainings = nextTrainings;
  showError(storageError, "");
  return true;
}

function formatStart(training) {
  const [year, month, day] = training.date.split("-");
  return day + "." + month + "." + year + " um " + training.time + " Uhr";
}

function renderConfirmations(training) {
  const participants = training?.participants;
  const count = participants ? String(participants.filter(({ status }) => status === "Zugesagt").length) : "–";
  const total = participants ? " von " + participants.length + " zugesagt" : "";
  if (confirmationCount.textContent !== count) confirmationCount.textContent = count;
  if (confirmationTotal.textContent !== total) confirmationTotal.textContent = total;
}

function renderNextTraining() {
  clearTimeout(nextTrainingTimer);
  const now = Date.now();
  let nextStart = Infinity;
  nextTrainingIndex = null;
  trainings.forEach((training, index) => {
    const [year, month, day] = training.date.split("-").map(Number);
    const [hour, minute] = training.time.split(":").map(Number);
    const date = new Date(0);
    date.setFullYear(year, month - 1, day);
    date.setHours(hour, minute, 0, 0);
    const start = date.getTime();
    if (start > now && start < nextStart) {
      nextStart = start;
      nextTrainingIndex = index;
    }
  });

  const next = trainings[nextTrainingIndex];
  const detailsAreOpen = Boolean(next) && nextTrainingIndex === selectedIndex;
  nextTrainingButton.setAttribute("aria-expanded", String(detailsAreOpen));
  nextTrainingActionLabel.textContent = detailsAreOpen ? "Details schließen" : "Details öffnen";
  nextTrainingButton.hidden = !next;
  emptyNextTraining.hidden = Boolean(next);
  if (!next) return;

  nextTrainingTitle.textContent = next.title;
  nextTrainingTime.dateTime = next.date + "T" + next.time;
  nextTrainingTime.textContent = formatStart(next);
  nextTrainingPlace.textContent = next.place;
  // Browser timers accept delays of up to about 24 days.
  const delay = Math.min(nextStart - now, 2_147_483_647);
  nextTrainingTimer = setTimeout(renderNextTraining, delay);
}

function openTraining(index) {
  selectedIndex = index;
  render();
  detailHeading.focus();
}

function closeTraining() {
  const previousIndex = selectedIndex;
  selectedIndex = null;
  render();
  if (previousIndex === nextTrainingIndex) {
    nextTrainingButton.focus();
  } else {
    trainingList.children[previousIndex]?.firstElementChild.focus();
  }
}

nextTrainingButton.addEventListener("click", () => {
  if (nextTrainingIndex === null) return;
  if (nextTrainingIndex === selectedIndex) {
    closeTraining();
  } else {
    openTraining(nextTrainingIndex);
  }
});
document.querySelector("#close-training").addEventListener("click", closeTraining);

function render() {
  renderNextTraining();
  trainingList.replaceChildren();
  emptyTrainings.hidden = trainings.length > 0;
  trainings.forEach((training, index) => {
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "training-link";
    if (index === selectedIndex) {
      button.setAttribute("aria-current", "true");
    }

    const title = document.createElement("strong");
    title.textContent = training.title;
    const summary = document.createElement("span");
    summary.className = "meta";
    summary.textContent = formatStart(training) + " · " + training.place;
    button.append(title, summary);
    button.addEventListener("click", () => openTraining(index));
    row.append(button);
    trainingList.append(row);
  });

  const training = trainings[selectedIndex];
  renderConfirmations(training);
  trainingDetail.hidden = !training;
  emptyDetail.hidden = Boolean(training) || trainings.length === 0;
  if (!training) return;

  detailHeading.textContent = training.title;
  trainingTime.dateTime = training.date + "T" + training.time;
  trainingTime.textContent = formatStart(training);
  trainingPlace.textContent = training.place;
  renderRecords("participant", training.participants);
  renderRecords("contact", training.contacts);
}

function renderRecords(type, records) {
  const settings = recordTypes[type];
  settings.list.replaceChildren();
  settings.empty.hidden = records.length > 0;
  records.forEach((record, index) => {
    const row = recordTemplate.content.firstElementChild.cloneNode(true);
    row.querySelector(".record-name").textContent = record.name;
    if (type === "participant") {
      const status = row.querySelector(".status");
      status.textContent = record.status;
      status.dataset.status = record.status;
      status.hidden = false;
    } else {
      const details = row.querySelector(".contact-data");
      for (const [field, label] of Object.entries(contactLabels)) {
        if (!record[field]) continue;
        const term = document.createElement("dt");
        term.textContent = label;
        const value = document.createElement("dd");
        value.textContent = record[field];
        details.append(term, value);
      }
      details.hidden = details.childElementCount === 0;
    }

    const edit = row.querySelector(".edit-record");
    edit.setAttribute("aria-label", record.name + " bearbeiten");
    edit.addEventListener("click", () => editRecord(type, index));
    const remove = row.querySelector(".remove-record");
    remove.setAttribute("aria-label", record.name + " entfernen");
    remove.addEventListener("click", () => {
      const nextTrainings = structuredClone(trainings);
      nextTrainings[selectedIndex][settings.collection].splice(index, 1);
      if (saveTrainings(nextTrainings)) {
        render();
        settings.heading.focus();
      }
    });
    settings.list.append(row);
  });
}

function openEditor(type, title, values, onSave, focusTarget) {
  document.querySelector("#editor-heading").textContent = title;
  const fields = document.querySelector("#" + type + "-fields");
  editorFields.replaceChildren(fields.content.cloneNode(true));
  for (const field of editorFields.querySelectorAll("[name]")) {
    if (Object.hasOwn(values, field.name)) {
      field.value = values[field.name];
    }
  }
  showError(editorError, "");
  submitEditor = onSave;
  savedFocus = focusTarget;
  editor.showModal();
}

editorForm.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
});

editorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = {};
  for (const [name, rawValue] of new FormData(editorForm)) {
    const field = editorForm.elements.namedItem(name);
    const value = rawValue.trim();
    if (field.required && !value) {
      field.setCustomValidity("Bitte fülle dieses Feld aus.");
      field.reportValidity();
      return;
    }
    values[name] = value;
  }
  if (submitEditor(values)) {
    editor.close();
    render();
    savedFocus.focus();
  }
});

document.querySelector("#cancel-editor").addEventListener("click", () => editor.close());

function editTraining(index = null) {
  const existing = trainings[index];
  const title = existing ? "Schulung bearbeiten" : "Schulung anlegen";
  openEditor("training", title, existing ?? {}, (values) => {
    const nextTrainings = [...trainings];
    const targetIndex = index ?? nextTrainings.length;
    nextTrainings[targetIndex] = { participants: [], contacts: [], ...existing, ...values };
    if (!saveTrainings(nextTrainings, editorError)) return false;
    selectedIndex = targetIndex;
    return true;
  }, detailHeading);
}

function editRecord(type, index = null) {
  const settings = recordTypes[type];
  const trainingIndex = selectedIndex;
  const records = trainings[trainingIndex][settings.collection];
  const title = index === null ? settings.addTitle : settings.editTitle;
  openEditor(type, title, records[index] ?? {}, (values) => {
    const nextTrainings = structuredClone(trainings);
    nextTrainings[trainingIndex][settings.collection][index ?? records.length] = values;
    return saveTrainings(nextTrainings, editorError);
  }, settings.heading);
}

document.querySelector("#add-training").addEventListener("click", () => editTraining());
document.querySelector("#edit-training").addEventListener("click", () => editTraining(selectedIndex));
document.querySelector("#add-participant").addEventListener("click", () => editRecord("participant"));
document.querySelector("#add-contact").addEventListener("click", () => editRecord("contact"));
document.querySelector("#delete-training").addEventListener("click", () => {
  const training = trainings[selectedIndex];
  if (!window.confirm("Möchtest du „" + training.title + "“ samt Teilnehmenden und Kontakten löschen?")) {
    return;
  }
  const nextTrainings = trainings.filter((_, index) => index !== selectedIndex);
  if (saveTrainings(nextTrainings)) {
    selectedIndex = null;
    render();
    document.querySelector("#overview-heading").focus();
  }
});

render();
