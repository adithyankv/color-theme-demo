const lightSlider = document.getElementById("light");
const lightSliderLabel = document.getElementById("light-value");

const chromaSlider = document.getElementById("chroma");
const chromaSliderLabel = document.getElementById("chroma-value");

const hueSlider = document.getElementById("hue");
const hueSliderLabel = document.getElementById("hue-value");

lightSlider.addEventListener("input", () => updateValue(lightSlider, lightSliderLabel));
chromaSlider.addEventListener("input", () => updateValue(chromaSlider, chromaSliderLabel));
hueSlider.addEventListener("input", () => updateValue(hueSlider, hueSliderLabel));

// for the intial update
updateValue(lightSlider, lightSliderLabel);
updateValue(hueSlider, hueSliderLabel);
updateValue(chromaSlider, chromaSliderLabel);

function updateValue(sliderElement, sliderLabelElement) {
  let sliderValue = sliderElement.value;
  sliderLabelElement.textContent = sliderValue;
}
