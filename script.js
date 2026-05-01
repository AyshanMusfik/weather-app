async function getWeather() {

let city = document.getElementById("city").value;

let apiKey = "7bff5f9a08f1b901cf543a9b9a04b01b";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);

let data = await response.json();

document.getElementById("result").innerHTML = `
<h2>${data.name}</h2>
<p>Temp: ${data.main.temp}°C</p>
<p>Weather: ${data.weather[0].main}</p>
`;

}