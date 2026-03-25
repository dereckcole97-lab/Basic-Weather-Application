let apiKey; //the key needs to be taken from the web
//it usually needs few hours before working
//and when i did the message was "Invalid API key"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q={Germany}&appid={7108f94c1d312720dcf7625675b6f7e2}" ;
//into apiUrl, the url needs to be added which is done
//there are still few things to remove from the URL
//once all will be working

async function checkWeather() {
    const response = await fetch(apiUrl + `&appid=${apiKey}`);
    var data = await response.json();
}