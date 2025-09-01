// 객체 만들기
const AboutMe = {
  name: "Heejin",
  age: 28,
  illness: false,
  sayHello: function () {
    console.log("안녕하세요!");
  },
};

// 객체 추가
AboutMe.mbti = "estj";
console.log("객체 추가");
console.log(AboutMe);
console.clear();

// 객체 수정
AboutMe.age = 27;
console.log("객체 수정");
console.log(AboutMe);

// 배열 만들기
const myDog = ["은동", "미소", 7, false, "yello", "blue"];
console.log("myDog 배열");
console.log(myDog);
console.clear();

// 배열 추가
console.log("배열 추가");
myDog.push("빨강");
console.log(myDog);
console.clear();

// 배열 수정
console.log("배열 수정");
myDog[3] = true;
console.log(myDog);
console.clear();

// 배열 삭제
console.log("배열 삭제");
myDog.pop();
console.log(myDog);
console.clear();

// 함수 만들기
function WhoAreYou() {
  console.log("누구세요?");
}
console.clear();

// 함수 호출(만)
WhoAreYou();

// 함수 호출 후 출력 값 변경하기
function theRest(a, b) {
  console.log(a % b);
}

theRest(50, 10);
