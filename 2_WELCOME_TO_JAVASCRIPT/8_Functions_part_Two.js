// (함수에서) 데이터를 전송받는 방법
// 인수 자리에 입력
// 변수명 짓듯 입력해주면 됨
// 두 개 이상 입력할 경우, 첫번째 인수 뒤에 콤마(,)를 입력해주면 됨
// 객체 안에서는 속성: 함수명: function() {}

function SayHello(nameOfPerson, age) {
  console.log("Hello my name is " + nameOfPerson + " and born in " + age);
}

SayHello("이금쪽", 1993);
// Hello my name is 이금쪽 and born in 1993

SayHello("코사녀", 1996);
// Hello my name is 코사녀 and born in 1996

SayHello("조금쪽", 1998);
// Hello my name is 조금쪽 and born in 1998

function plus(a, b) {
  console.log(a + b);
}

plus(8, 60);
// 68

function divide(a, b) {
  console.log(a / b);
}

divide(98, 20);
// 4.9

const earthSeason = {
  color: "pink",
  season: "spring",
  weather: "warm",
  happy: true,
  month: 4,
  represent: "flower",
  favoriteSeason: function () {
    console.log("hello!");
  },
};

console.log(earthSeason.color);
// pink

earthSeason.favoriteSeason();
// hello
