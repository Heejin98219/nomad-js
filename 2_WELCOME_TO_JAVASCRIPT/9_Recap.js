// 데이터 타입
// js가 이해할 수 있는 데이터의 종류
// 1. 문자 (string)
// 작은 따옴표(')로 시작해서 작은 따옴표로 끝나야 함
// 큰 따옴표 (")로 시작해서 큰 따옴표로 끝나야 함
// 2. 숫자
// 3. 불리언
// true (참)
// false (거짓)
// 4. null
// 변수가 비어있다는 것을 확실히 하고싶을 때 사용
// 5. undefined
// 변수에 값을 부여하지 않은 상태
// ex) let hello; 라고 선언한 뒤,
//     console.log(hello);
//     undefined

// const
// 값을 수정할 수 없음

// let
// 값을 수정할 수 있음

// var
// 절대 사용하면 안 됨
// let 같은 것
// const나 let처럼 구분을 할 수 없게 됨

// 1. 배열에 접근하는 방법
// 배열명[인덱스 번호];

// 2. 배열을 수정하는 방법
// 배열명[변경할 인덱스 번호] "원하는 값";

// 3. 배열에 추가하는 방법
// 배열명.push("원하는 값");

const fruits = [
  "strawberry",
  "blueberry",
  "watermelon",
  "peach",
  "mandarin",
  "shinemuscat",
];

fruits[1] = "apple";
console.log(fruits);
// [ "strawberry", "apple", "watermelon", "peach", "mandarin", "shinemuscat" ]

fruits.push("cherry");
console.log(fruits);
// [ 'strawberry', 'apple', 'watermelon', 'peach', 'mandarin', 'shinemuscat', 'cherry']
