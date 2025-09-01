// 객체
// 배열과 비슷함
// 변수 = { 변수의 관한 내용 작성 }
// 중괄호({}) 안에서 =를 사용하지 않음
// 중괄호({}) 안에서는 콜론(:)을 사용
// 객체가 두 개 이상인 경우, 첫 번째 값 뒤에 콤마(,) 입력
// 데이터를 정리하는데 좋은 방법
// 1. 접근하는 방법
// 객체(변수)명.속성
// 2. 수정하는 방법
// 객체(변수)명.속성 = 원하는 값;
// 3. 추가하는 방법
// 객체(변수)명. 속성 = 원하는 값;

const favoriteIdol = {
  name: "무한별희",
  fanclub: "아리아",
  age: 0,
  tall: false,
  handsome: true,
  members: 7,
};

console.log("객체에 접근");
console.log("fav 아이돌 name");
console.log(favoriteIdol.name);
// 무한별희

console.log("fav 아이돌 fanclub");
console.log(favoriteIdol.fanclub);
// 아리아

console.log("fav 아이돌 age");
console.log(favoriteIdol.age);

// 0
console.log("fav 아이돌 tall");
console.log(favoriteIdol.tall);
// false

console.log("fav 아이돌 hansome");
console.log(favoriteIdol.handsome);
// true

console.log("fav 아이돌 members");
console.log(favoriteIdol.members);
// 7

console.log("객체 수정");
console.log("fav 아이돌 name 수정");
console.log((favoriteIdol.name = "인피니트"));
// 인피니트

console.log("fav 아이돌 fanclub 수정");
console.log((favoriteIdol.fanclub = "인스피릿"));
// 인스피릿

console.log("fav 아이돌 age 수정");
console.log((favoriteIdol.age = 15));
// 15

console.log("fav 아이돌 tall 수정");
console.log((favoriteIdol.tall = true));
// true

console.log("fav 아이돌 hansome 수정");
console.log((favoriteIdol.handsome = false));
// false

console.log("fav 아이돌 members 수정");
console.log((favoriteIdol.members = 6));
// 6

const playerName = "eundong";
const playerPoints = 15000;
const playerCute = true;
const playerFat = "Little bit";

const myDog = {
  species: "maltese",
  age: 7,
  cute: true,
};

console.log("은동이 전체 객체");
console.log(myDog);
// { species: 'maltese', age: 7, cute: true }

console.log("은동이 종");
console.log(myDog.species);
// maltese

console.log("은동이 나이");
console.log(myDog.age);
// 7

console.log("은동이 귀여움 참 거짓");
console.log(myDog.cute);
// true
