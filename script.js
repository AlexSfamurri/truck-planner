const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast() {
    const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
    console.log("URL:",url);
    try{
            statusText.textContent = "Loading the forecast..."
            const response = await fetch(url);

        if(!response.ok){
            console.log("ERROR!ERROR!ERROR!");
            console.log("Something went wrong with the response");
            statusText.textContent = "Couldn't get that forecast. Pick 1 to 16 days.";
            return;
        }

        const data = await response.json();
        console.log("DATA:",data);

        results.textContent = "";

        const precipitationProbabilities = data.daily.precipitation_probability_max;
        const temperatures = data.daily.temperature_2m_max;
        const timesRaw = data.daily.time;
        const precipitationUnits = data.daily_units.precipitation_probability_max;
        const temperatureUnit = data.daily_units.temperature_2m_max;

        const times = timesRaw.map(time=>new Date(time).toLocaleString());


        for(let i = 0; i < times.length; i++){
            const listItem = document.createElement("li");
            listItem.className = "list-group-item";
            listItem.textContent = `Date: ${times[i]} Temperature: ${temperatures[i]}${temperatureUnit} Chance of Precipitation: ${precipitationProbabilities[i]}${precipitationUnits}`;
            results.appendChild(listItem);
        }

        statusText.textContent = `${daysBox.value}-day forecast`;

    }catch(error){
        console.log("ERROR!ERROR!ERROR!");
        console.error(error);
        statusText.textContent = "Couldn't get that forecast. Pick 1 to 16 days.";
        return;
    }
    
}   



forecastBtn.addEventListener("click", getForecast);