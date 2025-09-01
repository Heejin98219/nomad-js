// 함수
// 인수와 함수의 코드블럭 안의 함수는 함수 밖에서 접근할 수 없음

const me = {
  name: "Hailey",
  age: 98,
};

// me.name
// me.age
// console.log
// console은 사실 object였음
console.log(me, console);

function plus() {
  console.log(2 + 2);
}

plus();
// 4

const calculator = {
  add: function (a, b) {
    console.log(a, b);
  },
};

calculator.add(5, 1);
console.log();
