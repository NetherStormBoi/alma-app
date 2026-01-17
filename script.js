const bell = document.getElementById("bell-sound")
const container = document.querySelector(".container")
const text = document.getElementById("text")

const startBtn = document.getElementById("start-btn")
const stopBtn = document.getElementById("stop-btn")
const appInterface = document.getElementById("app-interface")

const totalTime = 19000 // 19 seconds per full cycle (19000ms)
const breatheTime = 4000 // 3 seconds In/Out
const holdTime = 7000 // 1.5 seconds Hold

//Timer storage (the "ID cards")
let loopTimer
let holdTimer
let exhaleTimer

// 1. listen for the click
startBtn.addEventListener("click", () => {
    //Hide button
    startBtn.classList.add("hidden")

    //Show app
    appInterface.classList.remove("hidden")

    //start the engine
    breathAnimation()
    loopTimer = setInterval(breathAnimation, totalTime) // Keep running the cycle over and over
})

//the stop logic
stopBtn.addEventListener("click", () => {
    //kill all the timers (the ghostbusting)
    clearInterval(loopTimer)
    clearTimeout(holdTimer)
    clearTimeout(exhaleTimer)

    //reset the visuals
    container.className = "container" //remove grow/shrink classes
    text.innerText = "Ready?"

    //swap the interface back
    appInterface.classList.add("hidden")
    startBtn.classList.remove("hidden")
})

function breathAnimation() {
    // 1. Breathe In
    text.innerText = "Breathe In!"
    container.className = "container grow" // Add the CSS class
    playSound() //ring!
    
    // 2. Hold (after 3 seconds)
    holdTimer = setTimeout(function() { //we save the timeout ID to 'holdTimer'
        text.innerText = "Hold"
        playSound() //ring!

        // 3. Breathe Out (after 3s + 1.5s)
        exhaleTimer = setTimeout(function() { //we save the timeout ID to 'exhaleTimer'
            text.innerText = "Breathe Out!"
            container.className = "container shrink" // Swap the CSS class
            playSound() //ring!
        }, holdTime)
        
    }, breatheTime)
}

function playSound() {
    bell.currentTime = 0; //rewind to start
    bell.play()
}

