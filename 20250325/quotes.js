const quotes = [
  {
    quote: "오늘도 좋은 하루 보내세요!",
    author: "👍✌️",
  },
  {
    quote: "오늘도 즐거운 하루 보내세요!",
    author: "👍✌️",
  },
  {
    quote: "바빠도 식사 챙기는 거 잊지 마세요!",
    author: "🍱🍘🍙🍚",
  },
  {
    quote: "안녕하세요!",
    author: "🙇🙇‍♂️🙇‍♀️",
  },
  {
    quote: "당신의 하루가 빛나길 바라요!",
    author: "⭐🌟🌠",
  },
  {
    quote: "당신의 노력이 꼭 빛날거에요!",
    author: "⭐🌟🌠",
  },
  {
    quote: "오늘, 좋은 일이 생길지도 몰라요!",
    author: "🍀",
  },
  {
    quote: "오늘도 당신을 응원합니다!",
    author: "🎉🎊",
  },
  {
    quote: "바쁜 하루 속에 당신도 잊지 말아요!",
    author: "🫵👍",
  },
  {
    quote: "오늘 하루, 당신 편은 여기 있어요!",
    author: "🙋🙋‍♂️🙋‍♀️",
  },
  {
    quote: "당신의 평범한 하루도 누구에겐 위로가 돼요!",
    author: "🥲👉🙂",
  },
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = todaysQuote.quote;
author.innerText = todaysQuote.author;
