const inputBox = document.querySelector(".input-box");
const searchBtn = document.getElementById("search-btn");
const weatherImg = document.querySelector(".weather-img");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");


async function checkWeather(city) {
    const api_key = "64cca2b4643fe53b2f9133fe572826cf";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

    const weather_data = await fetch(url).then(response => response.json());
    temperature.innerHTML = `${Math.round(weather_data.main.temp)}°C`;
    description.innerHTML = `${weather_data.weather[0].description}`;
    windSpeed.innerHTML = `${weather_data.wind.speed} kmph`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;

    console.log(weather_data);

    switch (weather_data.weather[0].main) {
        case "Clouds": weatherImg.src = "images/cloud.png"; break;
        case "Clear": weatherImg.src = "images/clear.png"; break;
        case "Rain": weatherImg.src = "images/rain.png"; break;
        case "Snow": weatherImg.src = "images/snow.png"; break;
        case "Mist": weatherImg.src = "images/mist.png"; break;
        case "Drizzle": weatherImg.src = "images/drizzle.png"; break;
        case "Thunderstorm": weatherImg.src = "images/lightening.png"; break;
        case "Haze": weatherImg.src = "images/haze.png"; break;
        case "Fog": weatherImg.src = "images/fog.png"; break;
        case "Smoke": weatherImg.src = "images/smoke.png"; break;
        case "Dust": weatherImg.src = "images/dust.png"; break;
        case "Sand": weatherImg.src = "images/sand.png"; break;
        case "Ash": weatherImg.src = "images/ash.png"; break;
        case "Squall": weatherImg.src = "images/squall.png"; break;

        default: weatherImg.src = "images/cloud_def.png";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(inputBox.value);
});
inputBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(inputBox.value);
    }
});