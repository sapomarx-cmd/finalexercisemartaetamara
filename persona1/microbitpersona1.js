radio.setGroup(1)
radio.setTransmitPower(4)
basic.showString("1")

basic.forever(function () {
    radio.sendString("FARO")
    basic.pause(200)
})
