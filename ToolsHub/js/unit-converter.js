const converterForm = document.querySelector("#converter-form");
const categorySelect = document.querySelector("#unit-category");
const valueInput = document.querySelector("#unit-value");
const fromSelect = document.querySelector("#unit-from");
const toSelect = document.querySelector("#unit-to");
const conversionResult = document.querySelector("#conversion-result");

const unitDefinitions = {
  length: [
    { value: "m", label: "Meters (m)", factor: 1 },
    { value: "km", label: "Kilometers (km)", factor: 1000 },
    { value: "cm", label: "Centimeters (cm)", factor: 0.01 },
    { value: "mm", label: "Millimeters (mm)", factor: 0.001 },
    { value: "mi", label: "Miles (mi)", factor: 1609.344 },
    { value: "ft", label: "Feet (ft)", factor: 0.3048 },
    { value: "in", label: "Inches (in)", factor: 0.0254 },
  ],
  weight: [
    { value: "kg", label: "Kilograms (kg)", factor: 1 },
    { value: "g", label: "Grams (g)", factor: 0.001 },
    { value: "lb", label: "Pounds (lb)", factor: 0.45359237 },
    { value: "oz", label: "Ounces (oz)", factor: 0.028349523125 },
  ],
  volume: [
    { value: "l", label: "Liters (L)", factor: 1 },
    { value: "ml", label: "Milliliters (mL)", factor: 0.001 },
    { value: "m3", label: "Cubic meters (m³)", factor: 1000 },
    { value: "gal", label: "US gallons (gal)", factor: 3.785411784 },
    { value: "qt", label: "US quarts (qt)", factor: 0.946352946 },
    { value: "cup", label: "US cups (cup)", factor: 0.2365882365 },
    { value: "floz", label: "US fluid ounces (fl oz)", factor: 0.0295735295625 },
  ],
  temperature: [
    { value: "c", label: "Celsius (°C)" },
    { value: "f", label: "Fahrenheit (°F)" },
    { value: "k", label: "Kelvin (K)" },
  ],
};

const absoluteZeroByUnit = {
  c: -273.15,
  f: -459.67,
  k: 0,
};

function populateUnits() {
  const units = unitDefinitions[categorySelect.value];

  for (const select of [fromSelect, toSelect]) {
    select.replaceChildren(
      ...units.map((unit) => {
        const option = document.createElement("option");
        option.value = unit.value;
        option.textContent = unit.label;
        return option;
      }),
    );
  }

  if (units.length > 1) {
    toSelect.selectedIndex = 1;
  }
}

function toBaseTemperature(value, unit) {
  if (unit === "f") return ((value - 32) * 5) / 9;
  if (unit === "k") return value - 273.15;
  return value;
}

function fromBaseTemperature(value, unit) {
  if (unit === "f") return (value * 9) / 5 + 32;
  if (unit === "k") return value + 273.15;
  return value;
}

function convertValue(value, category, fromUnit, toUnit) {
  if (category === "temperature") {
    return fromBaseTemperature(toBaseTemperature(value, fromUnit), toUnit);
  }

  const units = unitDefinitions[category];
  const fromFactor = units.find((unit) => unit.value === fromUnit).factor;
  const toFactor = units.find((unit) => unit.value === toUnit).factor;
  return (value * fromFactor) / toFactor;
}

categorySelect.addEventListener("change", populateUnits);

converterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = Number(valueInput.value);
  if (!Number.isFinite(value)) {
    conversionResult.textContent = "Enter a valid number.";
    return;
  }

  const category = categorySelect.value;
  if (
    category === "temperature" &&
    value < absoluteZeroByUnit[fromSelect.value]
  ) {
    conversionResult.textContent =
      "Temperature cannot be below absolute zero.";
    return;
  }

  const converted = convertValue(
    value,
    category,
    fromSelect.value,
    toSelect.value,
  );
  const formatted = Number(converted.toPrecision(10));
  const fromLabel = fromSelect.options[fromSelect.selectedIndex].text;
  const toLabel = toSelect.options[toSelect.selectedIndex].text;

  conversionResult.textContent = `${value} ${fromLabel} = ${formatted} ${toLabel}`;
});

populateUnits();
