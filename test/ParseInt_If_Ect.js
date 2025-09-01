// 함수 호출(만)
function dogName(name1, name2) {
  //   console.log("저는 " + name1 + " 이/가 아니고 " + name2 + "(이) 입니당");
  return "저는 " + name1 + " 이/가 아니고 " + name2 + "(이) 입니당";
}

// 함수 호출 후 출력 값 변경하기
console.log(dogName("미소", "은동"));
console.clear();

// if문
const milk = "choco";

if (milk === "choco") {
  console.log("초코우유에요");
}

console.log(milk === "choco");
console.clear();

// if else문
const coffee = "americano";

if (coffee === "americano") {
  console.log("아메리카노에요");
} else {
  console.log("아메리카노가 아니에요");
}

console.log(coffee === "vanilla latte");
console.clear();

// if else if문
const dessert1 = "icecream";
const dessert2 = "waffle";
const dessert3 = "bread";
const dessert4 = "macaron";

if (dessert2 === dessert3) {
  console.log("코드를 다시 확인해 주세요");
} else if (dessert1 !== dessert4) {
  console.log("맞는 코드입니다");
}

console.log(dessert2 === dessert3);
console.clear();
console.log(dessert2 !== dessert3);
console.clear();
console.log(dessert1 !== dessert4);
console.clear();
console.log(dessert1 === dessert4);
console.clear();

// 문자를 숫자로 형변환하기
const num1 = "3";
const numb1 = parseInt(num1);
console.log(numb1);
console.clear();

// &&
// true && true === true
// false && true === false
// true && false === false
// false && false === false

// ||
// true || true === true
// false || true === true
// true || false === true
// false || false === false
