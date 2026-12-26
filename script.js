
const symbols = ["🍒", "🍋", "🍇", "💎", "7️⃣", "⭐"];

function spinReels() {
  const reels = document.querySelectorAll(".reel");
  const result = document.querySelector(".result");

  if (reels.length !== 3) {
    result.textContent = "Reel elements not found!";
    return;
  }

  reels.forEach(reel => {
    const randomSymbol =
      symbols[Math.floor(Math.random() * symbols.length)];

    reel.textContent = randomSymbol;
  });

  const values = Array.from(reels).map(reel => reel.textContent);

  if (values.every(value => value === values[0])) {
    result.textContent = "🎉 Jackpot! Three matching symbols!";
  } else {
    result.textContent = "Try again!";
  }
}
