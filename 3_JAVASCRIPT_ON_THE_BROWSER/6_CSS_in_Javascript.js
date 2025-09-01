function handleTitleClick() {
  console.log(h1.style.color);
  // 1. h1의 color 획득
  // 2. h1의 color 설정
  h1.style.color = "pink";
  console.log(h1.stye.color);
  // 3. h1의 color 재 획득
}

h1.addEventListener("click", handleTitleClick);
