
const API_KEY = '6262a48fb024a02bdd4d23604a76d794'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const DEFAULT_CITY = 'Lahore';


const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loader = document.getElementById('loader');
const errorCard = document.getElementById('errorCard');
const errorMsg = document.getElementById('errorMsg');
const weatherCard = document.getElementById('weatherCard');


const cityName = document.getElementById('cityName');
const countryName = document.getElementById('countryName');
const weatherIcon = document.getElementById('weatherIcon');
const condition = document.getElementById('condition');
const tempValue = document.querySelector('.temp-value'); 
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const visibility = document.getElementById('visibility');
const feelsLike = document.getElementById('feelsLike');
const dateTime = document.getElementById('dateTime');
const weatherBadge = document.getElementById('weatherBadge');


fetchWeather(DEFAULT_CITY);


searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    handleSearch();
  }
});


function handleSearch() {
  const city = cityInput.value.trim();
  if (city === '') return;
  
  fetchWeather(city);
}


function fetchWeather(cityNameParam) {
  showLoading();

  const url = `${BASE_URL}?q=${cityNameParam}&appid=${API_KEY}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found. Please try again.');
      }
      return response.json();
    })
    .then(data => {
      displayWeather(data);
    })
    .catch(error => {
      showError(error.message);
    });
}

function displayWeather(data) {
  cityName.textContent = data.name;
  countryName.textContent = data.sys.country;
  condition.textContent = data.weather[0].description;
  tempValue.textContent = Math.round(data.main.temp);
  humidity.textContent = `${data.main.humidity}%`;
  windSpeed.textContent = `${data.wind.speed} m/s`;
  visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
  
  

  weatherBadge.textContent = data.weather[0].main;

  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

 
  loader.classList.add('hidden');
  errorCard.classList.add('hidden');
  weatherCard.classList.remove('hidden');
}

function showLoading() {
  loader.classList.remove('hidden');
  weatherCard.classList.add('hidden');
  errorCard.classList.add('hidden');
}

function showError(message) {
  errorMsg.textContent = message;
  loader.classList.add('hidden');
  weatherCard.classList.add('hidden');
  errorCard.classList.remove('hidden');
}