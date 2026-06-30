async function getWeatherData() {
    const cityValue = document.getElementById('city-input').value.trim();
    const daysValue = document.getElementById('days-input').value || 3;

    if (!cityValue) {
        alert("Please enter a city name!");
        return;
    }

    try {
        // Spring boot api call with variables
        const response = await fetch(`https://akshay-weather-backennd.onrender.com/weather/forecast?city=${cityValue}&days=${daysValue}`);
        
        if (!response.ok) throw new Error("City not found or server down");
        
        const data = await response.json();
        
        // Injecting the SVG dynamically from weatherIcon.js
        document.getElementById('icon-box').innerHTML = getDustStormSVG();

        // Mapping response to dashboard UI
        document.getElementById('city').innerText = data.weatherResponse.city;
        document.getElementById('region').innerText = `${data.weatherResponse.region}, ${data.weatherResponse.country}`;
        document.getElementById('current-temp').innerText = `${data.weatherResponse.temprature}°C`;
        document.getElementById('condition-text').innerText = data.weatherResponse.condition;
        document.getElementById('status-badge').innerText = `Alert: ${data.weatherResponse.condition}`;

        // Creating Forecast Grid Items Loop
        const forecastDiv = document.getElementById('forecast');
        forecastDiv.innerHTML = ''; 

        data.dayTemp.forEach(day => {
            const dateObj = new Date(day.date);
            const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

            forecastDiv.innerHTML += `
                <div class="forecast-card">
                    <span class="forecast-date">${formattedDate}</span>
                    <span class="forecast-desc">Dust Hazard</span>
                    <span class="forecast-temp">${day.minTemp}°C</span>
                </div>
            `;
        });

    } catch (error) {
        console.error("API Error occurred:", error);
        document.getElementById('city').innerHTML = `<span class="error-msg">Failed to fetch data for "${cityValue}"</span>`;
        document.getElementById('region').innerText = "Make sure your backend server is live and @CrossOrigin annotation is added.";
    }
}

// Add event listener to search button click
document.getElementById('search-btn').addEventListener('click', getWeatherData);

// Trigger first search on page load initialization
getWeatherData();