// const toDoForm = document.getElementById("todo-form");
// const toDoInput = toDoForm.querySelector("#todo-form input");
// const toDoList = document.getElementById("todo-list");
// const TODOS_KEY = "todos";

// const toDos = [];

// // toDos 배열의 내용을
// // localStorage에 저장하는 함수
// function saveTodos() {
//   //   localStorage.setItem("todos", toDos);
//   localStorage.setItem(TODOS_KEY, JSON.stringify(toDos));
// }

// function deleteTodo(event) {
//   // 삭제할 li
//   const li = event.target.parentElement;

//   // 삭제
//   li.remove();
//   toDos = toDos.filter((toDo) => toDo.id != parseInt(li.id));
// }

// function paintToDo(newTodo) {
//   const li = document.createElement("li");
//   li.id = newTodo.id;
//   const span = document.createElement("span");
//   span.innerText = newTodo;

//   const button = document.createElement("button");
//   button.innerText = "❌";

//   button.addEventListener("click", deleteTodo);

//   li.appendChild(span);
//   li.appendChild(button);
//   toDoList.appendChild(li);
// }

// function handleToDoSubmit(event) {
//   event.preventDefault();
//   const newTodo = toDoInput.value;
//   // 'submit' 이벤트 리스너가 실행되면
//   // input이 공란으로 전환되고
//   toDoInput.value = "";

//   const newTodoObj = {
//     text: newTodo,
//     id: Date.now(),
//   };
//   // newTodo의 데이터를
//   // toDos의 배열에 삽입하고
//   toDos.push(newTodo);
//   // 화면에 todo를 출력하고
//   paintToDo(newTodo);
//   // toDos 배열의 내용을
//   // localStorage에 저장하는 함수 출력
//   saveTodos();
// }

// toDoForm.addEventListener("submit", handleToDoSubmit);

// const savedToDos = localStorage.getItem(TODOS_KEY);

// if (savedToDos !== null) {
//   const parsedToDos = JSON.parse(savedToDos);
//   console.log(parsedToDos);
//   parsedToDos.forEach(paintToDo);
// }

const toDoForm = document.getElementById("todo-form");
const toDoInput = toDoForm.querySelector("#todo-form input");
const toDoList = document.getElementById("todo-list");

let toDos = [];

// 할 일 삭제
function deleteTodo(event) {
  const li = event.target.parentElement;
  li.remove();
  toDos = toDos.filter((toDo) => toDo.id !== parseInt(li.id));
}

// 할 일 화면에 추가
function paintToDo(newTodo) {
  const li = document.createElement("li");
  li.id = newTodo.id;
  const span = document.createElement("span");
  span.innerText = newTodo.text;

  const button = document.createElement("button");
  button.innerText = "❌";
  button.addEventListener("click", deleteTodo);

  li.appendChild(span);
  li.appendChild(button);
  toDoList.appendChild(li);
}

// 입력 후 제출
function handleToDoSubmit(event) {
  event.preventDefault();
  const newTodo = toDoInput.value;
  toDoInput.value = "";

  const newTodoObj = {
    text: newTodo,
    id: Date.now(),
  };

  toDos.push(newTodoObj);
  paintToDo(newTodoObj);
}

toDoForm.addEventListener("submit", handleToDoSubmit);
