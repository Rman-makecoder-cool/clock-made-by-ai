// Pre-set to 13:46 (24-hour format)
let hours = 13
let minutes = 46
let lastMinuteTick = input.runningTime()

// Button A: Add 1 hour (00 to 23)
input.onButtonPressed(Button.A, function () {
    hours = (hours + 1) % 24
    show24HourTime()
})

// Button B: Add 1 minute (00 to 59) and reset the second counter
input.onButtonPressed(Button.B, function () {
    minutes = (minutes + 1) % 60
    lastMinuteTick = input.runningTime()
    show24HourTime()
})

// Buttons A+B: Display the current 24-hour time
input.onButtonPressed(Button.AB, function () {
    show24HourTime()
})

function show24HourTime() {
    let hourText = hours < 10 ? "0" + hours : "" + hours
    let minText = minutes < 10 ? "0" + minutes : "" + minutes
    basic.showString(hourText + ":" + minText)
}

// Keep time accurately in the background
basic.forever(function () {
    if (input.runningTime() - lastMinuteTick >= 60000) {
        lastMinuteTick += 60000
        minutes += 1
        if (minutes >= 60) {
            minutes = 0
            hours = (hours + 1) % 24
        }
    }
    // Blink the centre LED every second
    led.toggle(2, 2)
    basic.pause(1000)
})
