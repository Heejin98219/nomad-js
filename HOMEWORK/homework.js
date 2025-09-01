// 조건 1. +, -, *, /, 제곱 기능
// 조건 2. 함수 코드블럭 안에 console.log() 넣지 않기

const calculator = {
  add: function (a, b) {
    return a + b;
  },
  minus: function (c, d) {
    return c - d;
  },
  multiply: function (e, f) {
    return e * f;
  },
  divide: function (g, h) {
    return g / h;
  },
  power: function (i, j) {
    return i ** j;
  },
};

console.log(calculator.add(10, 20));
console.log(calculator.minus(30, 40));
console.log(calculator.multiply(50, 60));
console.log(calculator.divide(70, 80));
console.log(calculator.divide(90, 100));

const plusResult = calculator.add(2, 3);
const minusResult = calculator.minus(plusResult, 10);
const timeResult = calculator.multiply(10, minusResult);
const divideResult = calculator.divide(timeResult, plusResult);
const powerResult = calculator.power(divideResult, minusResult);
// console.log()를 사용하면 이렇게 변수를 이용할 수 없음
