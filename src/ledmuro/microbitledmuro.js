radio.onReceivedString(function (receivedString) {
    if (receivedString == "ON") {
        strip.showColor(neopixel.colors(NeoPixelColors.White))
    } else if (receivedString == "OFF") {
        strip.clear()
        strip.show()
    }
})
let strip: neopixel.Strip = null
strip = neopixel.create(DigitalPin.P0, 30, NeoPixelMode.RGB)
strip.setBrightness(40)
strip.clear()
strip.show()
radio.setGroup(1)
basic.showString("3")
