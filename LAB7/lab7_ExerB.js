// Coach Contact button feedback
const contactBtn = document.getElementById("contact-coach-btn");
const contactFeedback = document.getElementById("contact-feedback");

contactBtn.addEventListener("click", function () {
  contactFeedback.textContent = "Message sent to Coach Amirul (amirul@kampusfit.my).";
});

// Form completion progress bar (25% per filled field)
const trackedFields = document.querySelectorAll(".tracked-field");
const progressBar = document.getElementById("form-progress-bar");
const formStatus = document.getElementById("form-status");
const membershipForm = document.getElementById("membership-form");
const submitMessage = document.getElementById("submit-message");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    formStatus.textContent = "Ready to submit!";
  } else {
    formStatus.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Form validation & submission handling
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let allValid = true;
  trackedFields.forEach(function (field) {
    if (field.value.trim() === "") {
      allValid = false;
    }
  });

  if (!allValid) {
    submitMessage.style.color = "#fca5a5";
    submitMessage.textContent = "Please fill in all 4 required fields before submitting.";
    return;
  }

  submitMessage.style.color = "#86efac";
  submitMessage.textContent = "Thank you for joining KampusFit!";
  membershipForm.reset();
  updateFormProgress();
});