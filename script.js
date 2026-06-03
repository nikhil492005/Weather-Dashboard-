const API_KEY = "8537a4a13cf44514823114824260206";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    try {

        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`
        );

        const data = await response.json();

        if(data.error){
            alert(data.error.message);
            return;
        }

        document.getElementById("city").innerText =
            `${data.location.name}, ${data.location.country}`;

        document.getElementById("temp").innerText =
            `${data.current.temp_c}°C`;

        document.getElementById("description").innerText =
            data.current.condition.text;

        document.getElementById("humidity").innerText =
            `${data.current.humidity}%`;

        document.getElementById("wind").innerText =
            `${data.current.wind_kph} km/h`;

        document.getElementById("feels").innerText =
            `${data.current.feelslike_c}°C`;

        document.getElementById("icon").src =
            "https:" + data.current.condition.icon;

    }
    catch(error){
        console.log(error);
        alert("Failed to fetch weather data");
    }
}