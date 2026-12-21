let cities = [];

function getCities() {
    cities = [];

    for (let i = 1; i <= 4; i++) {
        let city = document.querySelector("#city" + i).value;
        let temp = document.querySelector("#temperature" + i).value;

        
            let obj = {
                city: city,
                temperature: Number(temp)
            };

            cities.push(obj);
        
    }
}

function highestTemperature() {
    getCities();

    let highest = cities[0];

    for (let i = 1; i < cities.length; i++) {
        if (cities[i].temperature > highest.temperature) {
            highest = cities[i];
        }
    }

    let high_temp= document.querySelector("#hightemp") 
     high_temp.textContent ="Highest Temperature: " + highest.city + highest.temperature + "°C";

    console.log(cities);
}

function calculateAverage() {
    getCities();
    let total = 0;

    for (let i = 0; i < cities.length; i++) {
        total += cities[i].temperature;
    }

    let average = total / cities.length;

   let average_temp = document.querySelector("#average")
   average_temp.textContent =    "Average Temperature: " + average.toFixed(2) + "°C";

    console.log(cities);
}
