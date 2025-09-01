// 이 파일을 그대로 브라우저에서 열면
// 실행이 되는게 아니라
// 코드가 열림

// 브라우저는 자바스크립트를 파일만 열어서 실행하지 않음

const loginForm = document.querySelector("#login-form");
const loginInput = loginForm.querySelector("#login-form input");
const greeting = document.querySelector("#greeting");
const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

// (브라우저에) 사용자 정보를 저장하는 함수
function onLoginSubmit(event) {
  event.preventDefault();
  loginForm.classList.add(HIDDEN_CLASSNAME);
  localStorage.setItem(USERNAME_KEY, loginInput.value);
  paintGreetings();

  // const usernameThatTheUserWrote = loginInput.value;
  const username = loginInput.value;
  localStorage.setItem("username", username);
  paintGreetings(username);
}

// 사용자 정보를 호출하는 함수
function paintGreetings(username) {
  greeting.innerText = `Hello ${username}`;
  greeting.classList.remove(HIDDEN_CLASSNAME);
}

const savedUsername = localStorage.getItem(USERNAME_KEY);

// 사용자 여부를 호출한다.
if (savedUsername === null) {
  loginForm.classList.remove(HIDDEN_CLASSNAME);
  loginForm.addEventListener("submit", onLoginSubmit);
} else {
  // 사용자 정보를 재호출한다.
  paintGreetings();
}

// function handleLinkClick(event) {
//   event.preventDefault();
// }

// loginForm.addEventListener("submit", onLoginSubmit);
// link.addEventListener("click", handleLinkClick);
// (함수는 한 번만 실행)

// css에 있는 hidden이라는 class명 때문에 인풋이 보이지 않을 것이다.
// USERNAME_KEY를 가지고 local storage를 확인한다.
// 브라우저를 처음 실행했을 때는 key와 value는 null일 것이다.
// 즉, savedUsername은 null이고 if문의 조건은 참이다.
// 그러면 form에서 HIDDEN_CLASSNAME을 지워야 하니까
// 지우고 form이 표시될 것이며 addEventListner가 submit시
// onLoginSubmit 함수가 호출 될 것이다.
