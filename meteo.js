async function meteoCoordonne(nameData) {
    try {
        let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nameData}`);
        let data = await response.json();
        let coordonne = data
        let ville = coordonne.results[0].name
        document.getElementById("ville").textContent = `${ville}`

        localStorage.setItem("ville", JSON.stringify(ville))
        
        let latitudes = coordonne.results[0].latitude
        let longitudes = coordonne.results[0].longitude
        meteoGneralData(latitudes, longitudes)

    }
    catch (err) {

        console.error(err)

    }

}


async function meteoGneralData(latitudes, longitudes) {
    try {
        let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitudes}&longitude=${longitudes}&hourly=temperature_2m,weather_code,wind_speed_10m&current=temperature_2m,rain,wind_speed_10m`)
        let data = await response.json()
        let meteoGeneral = data
        affichageMeteo(meteoGeneral)
    
    }
    catch (err) { 
        console.error(err);

    }
}


btnVille.addEventListener("input", () => {
    let nameData = btnVille.value
    meteoCoordonne(nameData)
})

function affichageMeteo(meteoGeneral, ) {
    bonjour.innerHTML = ""
    
    bonjour.innerHTML += `  
                        <div
                            class=" bg-white flex flex-col justify-center items-center border rounded-xl w-[30%] h-35 gap-3">
                            <h1 class="  text-6xl"><i class="fa-solid fa-cloud-showers-heavy"></i></h1>
                            <p class=" text-xl">${meteoGeneral.current.rain} mm</p>
                        </div>

                        <div
                            class=" bg-white flex flex-col justify-center items-center border rounded-xl w-[30%] h-35 gap-3">
                            <h1 class="  text-6xl"><i class="fa-solid fa-wind"></i></h1>
                            <p class=" text-xl">${meteoGeneral.current.wind_speed_10m} km/h </p>
                        </div>
                        <div
                            class=" bg-white flex flex-col justify-center items-center border rounded-xl w-[30%] h-35 gap-3">
                            <h1 class="  text-6xl"><i class="fa-solid fa-temperature-high"> </i></h1>
                            <p class=" text-xl">${meteoGeneral.current.temperature_2m} ºc</p>
                        </div>
    `
}
