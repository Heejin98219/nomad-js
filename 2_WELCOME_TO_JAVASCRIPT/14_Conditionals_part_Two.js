// isNaN()
// 결과를 boolean 형식으로 알려줌

// if
// if (조건) {
//  조건이 참일 때
//  } else {
//  조건이 거짓일 때
//  }

const age = parseInt(prompt("How old are you?"));

console.log();

if (isNaN(age)) {
  console.log("Please write a number");
} else {
  console.log("Thank you for writing your age");
}
