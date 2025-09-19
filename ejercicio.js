
// Variables para almacenar las temperaturas
let tempFahrenheit;
let tempKelvin;
let tempCelsius;


while (isNaN(tempCelsius)) {

     tempCelsius = parseFloat(prompt("Ingrese la temperatura en grados Celsius: "));

    if (isNaN(tempCelsius)) {
        console.log("Ingrese un número válido.");
    }
}


tempFahrenheit = (tempCelsius * 9 / 5) + 32;
tempKelvin = tempCelsius + 273.15;

console.log("Grados Fahrenheit: " + tempFahrenheit);
console.log("Grados Kelvin: " + tempKelvin);



