async function fetchWeatherData(state) {
  if (!state) {
    displayError("Please enter a state code");
    return;
  }

  try {
    const response = await fetch(
      `https://api.weather.gov/alerts/active?area=${state.toUpperCase()}`
    );

    if (!response.ok) {
      throw new Error("Invalid state code or no data available");
    }

    const data = await response.json();
    displayWeather(data);

  } catch (error) {
    displayError(error.message);
  }
}

function displayError(message) {
  output.innerHTML = `<p class="error">Error: ${message}</p>`;
}

function displayWeather(data) {
  output.innerHTML = "";

  if (data.features.length === 0) {
    output.innerHTML = "<p>No active weather alerts for this state.</p>";
    return;
  }

  const alerts = data.features
    .map(feature => `<div class="alert-item">${feature.properties.headline}</div>`)
    .join("");

  output.innerHTML = `<div><strong>Active Alerts:</strong></div>${alerts}`;
}

// Connect elements
const stateInput = document.getElementById('stateInput');
const getAlerts = document.getElementById('getAlerts');
const output = document.getElementById('output');

getAlerts.addEventListener('click', () => {
  const state = stateInput.value.trim();
  fetchWeatherData(state);
});