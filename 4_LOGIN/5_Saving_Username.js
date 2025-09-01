// 브라우저에 뭔가를 저장할 수 있는 기능을 API라고 함
// 그 API의 이름을 local storage라고 함

// setItem
// local storage에 정보를 저장할 수 있음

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
