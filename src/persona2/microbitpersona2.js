let segnale = -128
let soglia = -65
radio.setGroup(1)
basic.showString("2")

radio.onReceivedString(function (receivedString) {
    if (receivedString == "FARO") {
        segnale = radio.receivedPacket(RadioPacketProperty.SignalStrength)
        if (segnale > soglia) {
            radio.sendString("ON")
            led.plot(2, 2)
        } else {
            radio.sendString("OFF")
            led.unplot(2, 2)
        }
    }
})

input.onButtonPressed(Button.A, function () {
    basic.showNumber(segnale)
})

