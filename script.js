const apiKey = "19c76db86433e75c973241af43a30d91";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async () => {

    const city = document.getElementById("city").value;

    if(city===""){
        alert("Please enter a city.");
        return;
    }


    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    console.log(data);
    console.log(data.cod);

    if(data.cod!=200){
        alert("City not found");
        return;
    }

    document.getElementById("cityName").innerText=data.name;
    document.getElementById("temp").innerText=Math.round(data.main.temp)+"°C";
    document.getElementById("condition").innerText=data.weather[0].main;
    document.getElementById("weathericon").src =`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    document.getElementById("humidity").innerText="Humidity : "+data.main.humidity+"%";
    document.getElementById("wind").innerText="Wind : " + (data.wind.speed * 3.6).toFixed(1) + "km/h";
    document.getElementById("feelsLike").innerText = "Feels Like : " + Math.round(data.main.feels_like) + "°C";
    document.getElementById("minTemp").innerText = "Min : " + Math.round(data.main.temp_min) + "°C";
    document.getElementById("maxTemp").innerText = "Max : " + Math.round(data.main.temp_max) + "°C";

});

document.getElementById("city").addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        searchBtn.click();
    }
});