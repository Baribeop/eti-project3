// let count = document.getElementById("number-count");

// const displayCount = document.getElementById("countdown");

// function countDown() {
//   setInterval(() => {
//     displayCount.innerText = variable;
//     count--;
//   }),
//     1000;
// }

// countDown();

// Select elements
const countInput = document.getElementById("number-count");
const btn = document.getElementById("btn");
const displayCount = document.getElementById("countdown");

let timer; // store interval ID

btn.addEventListener("click", () => {
  // Clear any previous timer
  clearInterval(timer);

  // Get number of seconds
  let count = parseInt(countInput.value);

  // Validate input
  if (isNaN(count) || count <= 0) {
    displayCount.innerText = "Enter a valid number!";
    return;
  }

  // Display initial count
  displayCount.innerText = count;

  // Start countdown
  timer = setInterval(() => {
    count--;
    displayCount.innerText = count;

    // When count reaches 0, stop
    if (count <= 0) {
      clearInterval(timer);
      displayCount.innerText = "Time's up!";
    }
  }, 1000);
});
