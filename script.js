
const textareaEl = document.getElementById("textarea1")
const totalCounterEl = document.getElementById("total-counter1");
const remainingCounterEl = document.getElementById("remaining-counter1");


textareaEl.addEventListener('input', () => {
    updateCounter()
    
})

function updateCounter() {
    totalCounterEl.innerText = textareaEl.value.length
    remainingCounterEl.innerText = textareaEl.getAttribute("maxLength") - textareaEl.value.length
}