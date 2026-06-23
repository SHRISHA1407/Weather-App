function getWeather() {
    const city = document.getElementById("cityInput").value;

    document.getElementById("weatherResult").innerHTML =
        "<h2>Weather for " + city + "</h2>" +
        "<p>Temperature: 30°C</p>" +
        "<p>Humidity: 70%</p>" +
        "<p>Wind Speed: 10 km/h</p>";
}