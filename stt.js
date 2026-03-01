let select = document.getElementById("selectLevel")
let paragraph = document.getElementById("paragraph")
let time = document.getElementById("time")
let input = document.getElementById("input")
let reset = document.getElementById("reset")
let isStarted = false
let timer;
let correctChars = 0
let paras = {
    Beginner: "Technology makes daily life easier and faster. It improves communication, work efficiency, and access to information.",
    Intermediate: "Economic growth depends on innovation, education, and stable institutions. Sustainable progress requires balancing expansion with social responsibility.",
    Advanced: "Artificial intelligence is reshaping global productivity by enhancing prediction, automation, and decision-making. Its long-term impact will depend on governance, ethics, and strategic integration."

}
input.disabled = true
select.addEventListener("change", (event) => {
    paragraph.innerHTML = ""
    let selectedLevel = event.target.value
    let currentText = paras[selectedLevel]
    let charArray = currentText.split("")
    console.log(charArray)
    charArray.forEach(char => {
        let span = document.createElement("span")
        span.innerText = char
        paragraph.appendChild(span)
    });
    input.disabled = false
})
function startTimer() {
    timer = setInterval(() => {
        if (Number(time.textContent) > 0) {
            time.textContent = String(parseInt(time.textContent) - 1)
        }
        else {
            input.disabled = true;
        }
    }, 1000);
}
input.addEventListener("input", (event) => {
    if (!isStarted) {
        startTimer()
        isStarted = true
    }
    let typedText = input.value.split("")
    let spans = paragraph.querySelectorAll("span")
    spans.forEach((span, index) => {
        let typedChar = typedText[index]
        if (!typedChar) {
            span.classList.remove("correct", "incorrect");
        } else if (typedChar === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("incorrect");
            correctChars++;
        } else {
            span.classList.add("incorrect");
            span.classList.remove("correct");
        }
    })
})
reset.addEventListener("click", (event) => {
    time.innerText = "60"
    clearInterval(timer)
    paragraph.innerText = "Select level first"
    input.value = ""
    select.value = ""
    currentText = ""
    isStarted = false
    input.disabled = true
})
