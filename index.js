const usertab = document.querySelector("[data-userWeather]");
const searchtab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".weather-container");
const grantAccess = document.querySelector(".grant-location-container");
const grantAccessBtn = document.querySelector("[data-grantaccess]")
const searchform = document.querySelector("[data-searchform]");
const lodingContainer = document.querySelector(".loding-container");
const userInfo = document.querySelector(".user-info-container");

const cityName = document.querySelector("[data-cityName]");
const countryIcon = document.querySelector("[data-countryIcon]");
const weatherDesc = document.querySelector("[data-weatherDesc]");
const weatherIcon = document.querySelector("[data-weatherIcon]");
const tempra = document.querySelector("[data-tem]");
const windSpeed = document.querySelector("[data-windSpeed]");
const humidity = document.querySelector("[data-humidity]");
const cloud = document.querySelector("[data-cloud]");

const searchInput = document.querySelector("[data-searchInput]")


let currentTab = usertab ;
const API_KEY = "5e20fec7a29832e609260d61759248d4";
currentTab.classList.add("current-teb");
getfromSessionStorage();

function switchTab(clickedtab){
    if(clickedtab != currentTab){
        currentTab.classList.remove("current-teb");
        currentTab = clickedtab;
        currentTab.classList.add("current-teb");

        if (!searchform.classList.contains("active")) {
            userInfo.classList.remove("active");
            grantAccess.classList.remove("active");
            searchform.classList.add("active");
        }
        else{
            searchform.classList.remove("active");
            userInfo.classList.remove("active");
            getfromSessionStorage();
        }
    }
}

async function fetchUserWeather(coordinates){
    const {lat, lon} = coordinates;
    grantAccess.classList.remove("active");
    lodingContainer.classList.add("active");
    try {
        const response  =await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
        const data = await response.json();

        lodingContainer.classList.remove("active");
        userInfo.classList.add("active");

        renderWeatherInfo(data);

    } catch (error) {
        lodingContainer.classList.remove("active");
        // add 404 error   
    }
}

function renderWeatherInfo(weatherInfo){

    cityName.innerText = weatherInfo?.name;
    countryIcon.src = `https://flagcdn.com/48x36/${weatherInfo?.sys?.country.toLowerCase()}.png`
    weatherDesc.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `https://openweathermap.org/img/wn/${weatherInfo?.weather?.[0]?.icon}.png`
    const newTempra= `${weatherInfo?.main?.temp} `;
    tempra.innerText = `${(newTempra - 273.15).toFixed(2)} °C`;
    windSpeed.innerText = `${weatherInfo?.wind?.speed.toFixed(2)} M/S`;
    humidity.innerText = `${weatherInfo?.main?.humidity.toFixed(2)} % `;
    cloud.innerText = `${weatherInfo?.clouds?.all.toFixed(2)} % `;
}

function getfromSessionStorage(){
    const localCoordinates  = sessionStorage.getItem("user-coordinates");
    if(!localCoordinates){
        grantAccess.classList.add("active");
    }
    else{
        const coordinates = JSON.parse(localCoordinates);
        fetchUserWeather(coordinates);
    }
}

usertab.addEventListener("click",() =>{
    switchTab(usertab);
});

searchtab.addEventListener("click",() =>{
    switchTab(searchtab);
});

function getLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else{   
        //give Error 
    }
}

function showPosition(position){
    const usercoordinates = {
        lat: position.coords.latitude, 
        lon: position.coords.longitude
    }

    sessionStorage.setItem("user-coordinates",JSON.stringify(usercoordinates));
    fetchUserWeather(usercoordinates)
    
}
grantAccessBtn.addEventListener("click",getLocation);

searchform.addEventListener("submit", (e) => {
    e.preventDefault();
    let cityName = searchInput.value;

    if (cityName === "") {
        return
    }
    
    fetchSearchWeather(cityName)
    searchInput.value =""
    
});

async function fetchSearchWeather(city){
    lodingContainer.classList.add("active");
    userInfo.classList.remove("active")
    grantAccess.classList.remove("active")

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`);
        const data =await response.json();
        lodingContainer.classList.remove("active");
        userContainer.classList.add("active");
        renderWeatherInfo(data);
    } catch (err) {

    }
}
