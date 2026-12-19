# [Proximity in the dark]

> An interactive installation that illuminates a strip of light on the wall when two people approach each other in the dark, making human connection visible through physical proximity.

![Fotografia principal do protótipo](/media/esempio.jpg) 
**Dupla:** [Marta Saporiti] · [Tamara Payer]\
**Turma:** [TJ]\
**Design de Inovação · Exercício Final de Computação Física · ESELx 2026/27**

---

## a) Conceito / Motivação

explores the theme of human connections and interpersonal space in a dark environment. The idea stems from the metaphor of points searching for each other: two people hold small, discreet devices. While they remain apart, the space stays in darkness; the moment they come closer, their proximity activates a stripe of LEDs on the wall, transforming an everyday, invisible gesture into an immediate luminous response.
The project has an artistic and expressive intention: inviting participants to become aware of the physical distance separating them and to experience light as a direct reflection of human encounter.

## b) Referências

- **[Scott Snibbe — *Boundary Functions* (1998)](https://www.snibbe.com/art/boundaryfunctions)** — Conceptual reference on how interactive technology can visualize invisible boundaries and spatial relationships between people in the same space. Explores personal space and human connection through projected light, showing that distance and boundaries only exist in relation to another presence.  

![Referência visual](/media/reference.png)

## c) Inputs / Outputs

### Componentes

| Component | Quantity | Function in the project | Input / Output |
|------------|-----------:|-------------------|----------------|
| BBC micro:bit | 3 | Microcontrollers (MCU): 1 Transmitter ("Beacon"), 1 Receiver/Meter, and 1 Wall Controller | Input / Output (Radio) |
| Built-in Radio Antenna (micro:bit) | 3 | Proximity detection via radio signal strength (RSSI) between the two people | Input |
| NeoPixel LED Strip (30 RGB LEDs) | 1 | Luminous circle on the wall that lights up white when in proximity | Output |
| Grove Shield for micro:bit | 1 | Stable connection between the wall micro:bit and the LED strip | — |
| Battery Holder (2x AAA) + Velcro | 2 | Portable power supply and chest attachment for the micro:bits | — |
| Smartphone USB Power Adapter + micro-USB Cable | 1 | Standalone power supply for the wall micro:bit and LED strip | — |

## Esquema do circuito

The system is divided into three wireless modules:
1. **Person 1 :** micro:bit 1 connected to the AAA battery holder, attached to the chest with velcro.
2. **Person 2 :** micro:bit 2 connected to the AAA battery holder, attached to the chest with velcro.
3. **Wall (Installation):** micro:bit 3 mounted on the Grove Shield, powered by a USB wall charger and connected to the NeoPixel strip.

![Esquema do circuito](/media/schema.jpeg)

| Pino do Arduino | Ligado a |
| micro:bit 3 Pin (Grove Shield) | Connected to |
|--------------------------------|--------------|
| P0 | Data signal (DIN) of the NeoPixel LED strip |
| 3V / VCC | Power supply (+) of the LED strip |
| GND | Ground (–) of the LED strip |
## d) MCU + Algoritmo

### Como funciona

The system uses the built-in radio communication of the three micro:bits on the same group (`group 1`):

- **Micro:bit 1 (Person 1 — "Beacon"):** set to low transmission power (`4`) to work well inside a room, continuously broadcasting the message `"FARO"` every 200 ms.
- **Micro:bit 2 (Person 2 — "Meter"):** receives the `"FARO"` message and measures the received signal strength (*Signal Strength* / RSSI). The closer the two people are, the higher (less negative) the value. If it exceeds the defined threshold (`-65`), it sends `"ON"` to the wall micro:bit and lights up the center LED `(2, 2)` as feedback; otherwise, it sends `"OFF"`.
- **Micro:bit 3 (Wall — LED Strip):** listens for `"ON"` and `"OFF"` messages. Upon receiving `"ON"`, it turns on all 30 NeoPixel LEDs in white (brightness `40`); upon receiving `"OFF"`, it turns off the strip.

```text
MICRO:BIT 1 (Beacon):
  REPEAT EVERY 200 ms: send "FARO" via radio

MICRO:BIT 2 (Meter):
  WHEN receiving "FARO":
    read signal strength (RSSI)
    IF signal > -65
      THEN send "ON" (and turn on center LED)
      ELSE send "OFF" (and turn off center LED)

MICRO:BIT 3 (Wall):
  WHEN receiving "ON"  -> turn on LED strip in white
  WHEN receiving "OFF" -> turn off LED strip
```

### Calibration

Distance calibration was performed by pressing **Button A** on Micro:bit 2 to display the real-time received signal strength (RSSI) on the LED matrix at different positions in the room.

| Situation | Value read (RSSI) |
|-----------|------------------:|
| People far apart (opposite sides of the room) | ≈ -90 to -128 |
| People close together (interaction zone) | > -65 |
| **Chosen threshold (`soglia`)** | **-65** |

### Code

The code for the three micro:bits was developed in **Microsoft MakeCode** (TypeScript/JavaScript), using the official `neopixel` extension on Micro:bit 3:

<details>
<summary><strong>1. Code — Micro:bit 1 (Person 1 — Beacon)</strong></summary>

```typescript
radio.setGroup(1)
radio.setTransmitPower(4)
basic.showString("1")

basic.forever(function () {
    radio.sendString("FARO")
    basic.pause(200)
})
```
</details>

<details>
<summary><strong>2. Code — Micro:bit 2 (Person 2 — Meter)</strong></summary>

```typescript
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
```
</details>

<details>
<summary><strong>3. Code — Micro:bit 3 (Wall — LED Strip)</strong></summary>

```typescript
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
```
</details>

## Prototype Record

![Prototype in use](media/componenti2.jpg)

**Video:** [Watch demonstration video on YouTube](https://youtu.be/kPNWC58SPP4)

## Process

- **Iteration 1 (Ultrasonic sensor):** Initially, we considered using an ultrasonic distance sensor attached to the chest with velcro. However, ultrasonic sensors detect any obstacle (walls, objects) and require both people to be facing each other directly.
- **Iteration 2 (Radio signal between micro:bits):** Switching to radio signal strength (RSSI) measurement between two micro:bits solved this issue: the devices only communicate with each other, ignore walls or objects, and work even when the people are not perfectly aligned, while also making the wearable modules lighter and more comfortable.
- **Iteration 3 (Standalone power and wall mounting):** To free the installation from the computer, the wearable modules were powered by AAA battery holders with velcro, and the wall module was connected to a smartphone USB charger, with the LED strip mounted to the wall using removable adhesive.

## Use of AI

Artificial intelligence (Gemini) was used to assist in exploring the wireless radio signal (RSSI) architecture, structuring the MakeCode scripts for the three micro:bits, and drafting/organizing this documentation.
