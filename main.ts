function moveServo2 (startAngle: number, targetAngle: number, delay: number) {
    for (let index = 0; index <= Math.abs(targetAngle - startAngle); index++) {
        if (targetAngle >= startAngle) {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, startAngle + index)
        } else {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, startAngle - index)
        }
        basic.pause(delay)
    }
}
radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
    if (receivedNumber == 0) {
        moveServo2(110, 130, 20)
        basic.pause(500)
        moveServo2(130, 90, 20)
        basic.pause(500)
        moveServo2(90, 110, 20)
    }
    if (receivedNumber == 1) {
        moveServo1(100, 170, 20)
        basic.pause(500)
        moveServo1(170, 30, 20)
        basic.pause(500)
        moveServo1(30, 100, 20)
    }
})
input.onButtonPressed(Button.A, function () {
    moveServo1(100, 170, 20)
    basic.pause(500)
    moveServo1(170, 30, 20)
    basic.pause(500)
    moveServo1(30, 100, 20)
})
input.onButtonPressed(Button.B, function () {
    moveServo2(110, 130, 20)
    basic.pause(500)
    moveServo2(130, 90, 20)
    basic.pause(500)
    moveServo2(90, 110, 20)
})
function moveServo1 (startAngle: number, targetAngle: number, delay: number) {
    for (let index = 0; index <= Math.abs(targetAngle - startAngle); index++) {
        if (targetAngle >= startAngle) {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo1, startAngle + index)
        } else {
            kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo1, startAngle - index)
        }
        basic.pause(delay)
    }
}
basic.showIcon(IconNames.Happy)
radio.setGroup(1)
kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo1, 90)
// Nicken 
kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, 110)
