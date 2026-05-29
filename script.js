// Dynamically making bubbles and printing random numbers
let hit_rn = 0;
let score = 0;
let timer = 60;

function Bubble_Maker() {
  let bubble = "";
  let maxBubbles = window.innerWidth <= 767 ? 80 : 102;
  for (i = 1; i <= maxBubbles; i++) {
    let rand_num = Math.floor(Math.random() * 10);
    bubble += `<div class="bubble">${rand_num}</div>`;
  }
  let contbtm = document.querySelector(".cont_bottom");
  contbtm.innerHTML = bubble;
}
Bubble_Maker();

// Printing dynamic hit value
function Dynamic_Hit() {
  hit_rn = Math.floor(Math.random() * 10);
  let hit = document.querySelector("#hit_val");
  hit.textContent = hit_rn;
}
Dynamic_Hit();

// Timer
function timer_functionality() {
  let timer_val = document.querySelector("#timer_val");
  let timer_fnc = setInterval(function () {
    if (timer > 0) {
      timer--;
      timer_val.textContent = timer;
    } else {
      clearInterval(timer_fnc);
      document.querySelector(
        ".cont_bottom"
      ).innerHTML = `<h1 style="color:black; font-weight:bold; font-family: cursive;">Game Over</h1>`;
    }
  }, 1000);
}
timer_functionality();

// Score
function score_functionality() {
  score += 10;
  let score_val = document.querySelector("#score_val");
  score_val.textContent = score;
}

function Main_Logic() {
  document
    .querySelector(".cont_bottom")
    .addEventListener("click", function (info) {
      let clicked = Number(info.target.textContent);
      if (clicked === hit_rn) {
        score_functionality();
        Dynamic_Hit();
        Bubble_Maker();
      }
    });
}
Main_Logic();
