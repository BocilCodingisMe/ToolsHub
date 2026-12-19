const percentageForm = document.querySelector("#percentage-form");
const calculationMode = document.querySelector("#calculation-mode");
const firstValueInput = document.querySelector("#first-value");
const secondValueInput = document.querySelector("#second-value");
const firstValueLabel = document.querySelector("#first-value-label");
const secondValueLabel = document.querySelector("#second-value-label");
const percentageResult = document.querySelector("#percentage-result");

const modeFields = {
  "percent-of": {
    firstLabel: "Percentage (%)",
    firstPlaceholder: "e.g. 15",
    secondLabel: "Number",
    secondPlaceholder: "e.g. 200",
  },
  "find-percent": {
    firstLabel: "Part",
    firstPlaceholder: "e.g. 25",
    secondLabel: "Whole",
    secondPlaceholder: "e.g. 200",
  },
  "percent-change": {
    firstLabel: "Original value",
    firstPlaceholder: "e.g. 80",
    secondLabel: "New value",
    secondPlaceholder: "e.g. 100",
  },
};

function updateFields() {
  const fields = modeFields[calculationMode.value];
  firstValueLabel.textContent = fields.firstLabel;
  firstValueInput.placeholder = fields.firstPlaceholder;
  secondValueLabel.textContent = fields.secondLabel;
  secondValueInput.placeholder = fields.secondPlaceholder;
  percentageResult.textContent = "Enter values to see the result.";
}

calculationMode.addEventListener("change", updateFields);

percentageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstValue = Number(firstValueInput.value);
  const secondValue = Number(secondValueInput.value);

  if (!Number.isFinite(firstValue) || !Number.isFinite(secondValue)) {
    percentageResult.textContent = "Enter valid numbers.";
    return;
  }

  let result;
  let message;

  if (calculationMode.value === "percent-of") {
    result = (firstValue / 100) * secondValue;
    message = `${firstValue}% of ${secondValue} is`;
  } else if (calculationMode.value === "find-percent") {
    if (secondValue === 0) {
      percentageResult.textContent = "The whole value cannot be zero.";
      return;
    }

    result = (firstValue / secondValue) * 100;
    message = `${firstValue} is`;
  } else {
    if (firstValue === 0) {
      percentageResult.textContent =
        "The original value cannot be zero for percentage change.";
      return;
    }

    result = ((secondValue - firstValue) / firstValue) * 100;
    message = `The percentage change from ${firstValue} to ${secondValue} is`;
  }

  if (!Number.isFinite(result)) {
    percentageResult.textContent = "The result is outside the supported range.";
    return;
  }

  const formattedResult = Number(result.toPrecision(10));
  const suffix = calculationMode.value === "percent-of" ? "" : "%";
  const resultDescription =
    calculationMode.value === "find-percent"
      ? `${message} ${formattedResult}% of ${secondValue}.`
      : `${message} ${formattedResult}${suffix}.`;
  percentageResult.textContent = resultDescription;
});
