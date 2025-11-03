/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound

*/

let measures = document.getElementById("measures")
let inputEl = document.getElementById("input-el")
let conversionDiv = document.getElementById("conversion-div")


measures.addEventListener("change", function(){
    inputEl.innerHTML =`<input type="number" id="input-num" ><button id="convert-btn">Convert</button>`
    
    document.getElementById("convert-btn").addEventListener("click", convert);
})

function convert() {
    const inputNum = document.getElementById("input-num"); 
    let unit = measures.value
    
    if (unit === "length") {
        length(inputNum)
    } else if (unit === "volume") {
        volume(inputNum)
    } else if (unit === "mass"){
        mass(inputNum)
    } else {
        conversionDiv.innerHTML = `<p>Please enter a value first!</p>`
    }

}

function length(inputNum) {
    let feet = inputNum.value * 3.281
    let metres = inputNum.value / 3.281
    
    
    let lengthStr = `
    <div id="inner-conversion-div">
    <h2>Length Conversion</h2>
    <p>${inputNum.value} metres = ${feet.toFixed(3)} feet</p><p> ${inputNum.value} feet = ${metres.toFixed(3)} metres</p></div>`
    
    conversionDiv.innerHTML = lengthStr
}

function volume(inputNum) {
    let gallons = inputNum.value * 0.264
    let liters = inputNum.value / 0.264
    
    let volumeStr = `<div id="inner-conversion-div"><h2>Volume Conversion</h2>
    <p>${inputNum.value} Liters = ${gallons.toFixed(3)} gallons</p><p>${inputNum.value} gallons = ${liters.toFixed(3)} liters</p></div>`
    
    conversionDiv.innerHTML = volumeStr
    
}

function mass(inputNum) {
    let pounds = inputNum.value * 2.204
    let kilograms = inputNum.value / 2.204
    
    let massStr = `<div id="inner-conversion-div"><h2>Mass Conversion</h2>
    <p>${inputNum.value} pounds = ${kilograms.toFixed(3)} kilograms</p><p>${inputNum.value} kilograms = ${pounds.toFixed(3)} pounds</p></div>`
    
    conversionDiv.innerHTML = massStr    
}