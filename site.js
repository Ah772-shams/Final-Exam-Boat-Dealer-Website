const boatSelect = document.querySelector("#boat");

if (boatSelect) {
  const requestedBoat = new URLSearchParams(window.location.search).get("boat");
  if (["boat-1", "boat-2", "boat-3"].includes(requestedBoat)) {
    boatSelect.value = requestedBoat;
  }
}

const dateInput = document.querySelector("#date");
if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  dateInput.min = localToday;
}

const inquiryForm = document.querySelector("#inquiry-form");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    const boatName = boatSelect?.selectedOptions[0]?.text || "your selected boat";
    const name = document.querySelector("#name")?.value.trim();
    status.textContent = `Thank you${name ? ", " + name : ""}. Your inquiry for ${boatName} is ready.`;
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
