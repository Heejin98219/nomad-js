// 배열 (array)
// 시작과 끝에 대괄호 ([])를 사용
// 대괄호 안의 각각의 항목들은 쉼표로 분리해야 함
// 모든 데이터 타입이 들어갈 수 있음
// 변수 안에 데이터의 목록을 가지기 위해 사용
// 1. 배열에 접근하는 방법
// 변수[접근할 항목의 번호 즉, 인덱스]

alldaysOfWeek[4];
// 금요일

// 2. 배열을 추가하는 방법
// 변수.push("")
alldaysOfWeek.push("일요일2");
// "월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일", "일요일2"

// 컴퓨터는 '0'부터 시작

const mon = "월요일";
const tue = "화요일";
const wed = "수요일";
const thu = "목요일";
const fri = "금요일";
const sat = "토요일";
const sun = "일요일";

const daysOfWeek = mon + tue + wed + thu + fri + sat + sun;
// 월요일화요일수요일목요일금요일토요일일요일

const alldaysOfWeek = [mon, tue, wed, thu, fri, sat, sun];
// "월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"
