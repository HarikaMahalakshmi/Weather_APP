let result=document.getElementById("result");
let search=document.getElementById("search");
let cityRef=document.getElementById("city");

let key="f5c2a4f8926425db26fa83802dd30751";
//Function to fetch weather details from ApI
let getWeather =(event) =>{
    event.preventDefault();
    let cityValue=cityRef.value;
    if(cityValue.length==0){
        result.innerHTML=`<h3 class="msg">Please Enter a City Name</h3>`
    }
    else{
        let url=`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${key}&units=metric`;
        cityRef.value="";
        fetch(url)
        //Promises .then-Fulfilled, .catch-Executed when Rejected
        .then((resp)=>resp.json())
        //Afer converting into JSON what to do?
        .then((data)=>{
            result.innerHTML=`
            <div id="Big" >
            <h2 align="center">${data.name}</h2>
            <h4 class="weather" align="center">${data.weather[0].main}</h4>
            <h4 class="desc" align="center">${data.weather[0].description}</h4>
            <div id="pic"><img src="https://openweathermap.org/img/w/${data.weather[0].icon}.png" height="50" width="50"/></div>
            <h1 align="center">${data.main.temp}&#176</h1>
            <div class="temp-container">
            <div>
            <h4 class='title'>Min</h4>
            <h4 class='temp'>${data.main.temp_min}</h4></div>
            <div>
            <h4 class='title'>Max</h4>
            <h4 class='temp'>${data.main.temp_max}</h4>
            </div>
            </div>
            </div>
            `
        })
        //&#176-is for degree symbol
        //response given by computer is not directly understood by humans. so converting into json format.
        .catch(()=>{
            result.innerHTML=`<h3 class="msg">City Not Found!!!.</h3>`;
        })
    }
};

search.addEventListener("click",getWeather);
window.addEventListener("load",getWeather);