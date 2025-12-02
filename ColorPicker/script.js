// script.js

// Select elements
const colorInput = document.getElementById('colorInput');
const redSlider = document.getElementById('red');
const greenSlider = document.getElementById('green');
const blueSlider = document.getElementById('blue');
const rgbValue = document.getElementById('rgbValue');

// Function to update the background color
function updateBackgroundColor() {
  const red = redSlider.value;
  const green = greenSlider.value;
  const blue = blueSlider.value;
  const rgb = `rgb(${red}, ${green}, ${blue})`;

  // Update background and text
  document.body.style.backgroundColor = rgb;
  rgbValue.textContent = rgb;
}

// Color picker event
colorInput.addEventListener('input', (e) => {
  const color = e.target.value;
  document.body.style.backgroundColor = color;

  // Update sliders to match the selected color
  const red = parseInt(color.slice(1, 3), 16);
  const green = parseInt(color.slice(3, 5), 16);
  const blue = parseInt(color.slice(5, 7), 16);

  redSlider.value = red;
  greenSlider.value = green;
  blueSlider.value = blue;

  rgbValue.textContent = `rgb(${red}, ${green}, ${blue})`;
});

// RGB sliders event
[redSlider, greenSlider, blueSlider].forEach((slider) => {
  slider.addEventListener('input', updateBackgroundColor);
});
