
// First we initialize the count as 0
// Then we listen for clicks on the increment button
// Each click, we add 1 to the count variable
// Then we change the count-el in the HTML to reflect the new count value
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

console.log(countEl)

let count = 0

function increment() {
    count += 1
    countEl.innerText = count // OR document.getElementById("count-el").innerText = count
    console.log("The button was clicked")
}

function save(){
    let countStr = count + " - "
    saveEl.textContent += countStr  // saveEl.innerText it returns Only visible text  
    console.log(count)
    count = 0
    countEl.innerText = count
}