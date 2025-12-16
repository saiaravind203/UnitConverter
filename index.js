/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const inputNum = document.getElementById("input-num")
const convertBtn= document.getElementById("convert-btn")
const meterValue= document.getElementById("meter-value")
const literValue= document.getElementById("liter-value")
const kiloValue= document.getElementById("kilo-value")

convertBtn.addEventListener("click",function(){
    const baseValue= inputNum.value
    console.log(baseValue)
    length(baseValue)
    volume(baseValue)
    mass(baseValue)
})
function length(mValue){
    let fValue = mValue * 3.281
    let ftValue = mValue / 3.281
    meterValue.textContent = `${mValue} meters = ${fValue.toFixed(3)} feet | ${mValue} feet = ${ftValue.toFixed(3)} meters`
}
function volume(lValue){
    let gValue = lValue * 0.264
    let gaValue = lValue / 0.264
    literValue.textContent = `${lValue} liters = ${gValue.toFixed(3)} gallons | ${lValue} gallons = ${gaValue.toFixed(3)} liters`
}
function mass(kValue){
    let pValue = kValue * 2.204
    let puValue = kValue / 2.204
    kiloValue.textContent = `${kValue} kilos = ${pValue.toFixed(3)} pounds | ${kValue} pounds = ${puValue.toFixed(3)} kilos`
}