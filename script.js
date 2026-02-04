document.addEventListener("DOMContentLoaded" , ()=>{

let CityInput = document.getElementById("city-input");
let GetWeatherBtn = document.getElementById("get-weather-btn");
let WeatherInfo = document.getElementById("weather-info");
let CityNameDisplay = document.getElementById("city-name");
let TemperatureDisplay = document.getElementById("temperature");
let DescriptionDisplay = document.getElementById("description");
let ErrorMsg = document.getElementById("error-message");

    const API_Key = "8ff350c52ce7378525207cadfca5b818";
    GetWeatherBtn.addEventListener("click" , async ()=>{
        let Input = CityInput.value.trim();
        if (!Input) {
            return;
        }
        CityInput.value = "" //clear input
        //when we give API request it's take some time
        //because data in another continents
        try {
            const weatherData = await fetchData(Input);
            DisplayData(weatherData);
        } catch (error) {
            ThroughError();
        } 

        

    })

    async function fetchData(city){
        //fetching the data 
        const url = `https://api.openweathermap.org/data/2.5/weather?q=
         ${city}&units=metric&appid=${API_Key}`;
         const respons = await fetch(url);
         console.log(typeof respons);
         console.log(respons);
         if (!respons.ok) {
            throw new Error("City not found");   
         }

        const data = respons.json();
        return data;
         
    }
    function DisplayData(data) {
        console.log(data);
        const {name , main ,weather} = data;
        //city information 
        CityNameDisplay.textContent = `${name}`;
        TemperatureDisplay.textContent = `Temperature :- ${main.temp} °C`;
        DescriptionDisplay.textContent = `weather :- ${weather[0].description}`
        //unlock hidden
        WeatherInfo.classList.remove("hidden");
        ErrorMsg.classList.add("hidden");
        

    }

    function ThroughError(){
        WeatherInfo.classList.add("hidden");
        ErrorMsg.classList.remove("hidden");
    }
})