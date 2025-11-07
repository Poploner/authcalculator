let digit1 = document.getElementById("digit1")
let digit2 = document.getElementById("digit2")
let digit3 = document.getElementById("digit3")
let digit4 = document.getElementById("digit4")
let digit5 = document.getElementById("digit5")
let digit6 = document.getElementById("digit6")
let digit7 = document.getElementById("digit7")
let digit8 = document.getElementById("digit8")
let digit9 = document.getElementById("digit9")
let digit0 = document.getElementById("digit0")
let digit00 = document.getElementById("digit00")
let digitAc = document.getElementById("digitAc")
let digitDe = document.getElementById("digitDe")
let digitDot = document.getElementById("digitDot")
let digitDiv = document.getElementById("digitDiv")
let digitMul = document.getElementById("digitMul")
let digitSub = document.getElementById("digitSub")
let digitAdd = document.getElementById("digitAdd")
let digitEqual = document.getElementById("digitEqual")
let myInput = document.getElementById("myInput")

digit7.addEventListener("click", () => {
    myInput.value += "7"
})
digit1.addEventListener("click", () => {
    myInput.value += "1"
})
digit2.addEventListener("click", () => {
    myInput.value += "2"
})
digit3.addEventListener("click", () => {
    myInput.value += "3"
})
digit4.addEventListener("click", () => {
    myInput.value += "4"
})
digit5.addEventListener("click", () => {
    myInput.value += "5"
})
digit6.addEventListener("click", () => {
    myInput.value += "6"
})
digit8.addEventListener("click", () => {
    myInput.value += "8"
})
digit9.addEventListener("click", () => {
    myInput.value += "9"
})
digit0.addEventListener("click", () => {
    myInput.value += "0"
})
digit00.addEventListener("click", () => {
    myInput.value += "00"
})
digitAc.addEventListener("click", () => {
    myInput.value = " "
})
digitDe.addEventListener("click", () => {
    myInput.value = myInput.value.toString().slice(0,-1)
})
digitDot.addEventListener("click", () => {
    myInput.value += "."
})
digitDiv.addEventListener("click", () => {
    myInput.value += "/"
})
digitMul.addEventListener("click", () => {
    myInput.value += "*"
})
digitSub.addEventListener("click", () => {
    myInput.value += "-"
})
digitAdd.addEventListener("click", () => {
    myInput.value += "+"
})
digitEqual.addEventListener("click", () => {
    myInput.value = eval(myInput.value)
})