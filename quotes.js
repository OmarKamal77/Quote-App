// Array of quotes
let quotes = [
  {
    quote: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  {
    quote: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
  },
  {
    quote: "Happiness depends upon ourselves.",
    author: "Aristotle",
  },
];

let lastIndex = -1; // لتجنب تكرار الكوت نفس المرة اللي قبلها

function generateQuote() {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;

  document.getElementById(
    "quoteOutput"
  ).innerText = `"${quotes[randomIndex].quote}"`;
  document.getElementById(
    "authorOutput"
  ).innerText = `-- ${quotes[randomIndex].author}`;
}
