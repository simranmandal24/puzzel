
function login() {
    const username = document.getElementById("username").value.trim();
    if (username === "") {
      alert("Please enter your name to play.");
      return;
    }
  
      document.getElementById("login-container").style.display = "none";
    document.getElementById("game-container").style.display = "block";
  
     document.getElementById("playerName").textContent = username;
  }
  


  document.querySelector(login).addEventListener('click', () => {
    const music = document.getElementById('bg-music');
    music.play();
  
       document.querySelector('.puzzle-box').style.display = 'block';
  });
  





















let gameStarted = false;
let currentRoom = 1;
let score = 0;
let timer;
let timeLeft = 30;

const puzzles = {
  1: { question: "I speak without a mouth and hear without ears. What am I?", answer: "echo" },
  2: { question: "What has keys but can’t open locks?", answer: "piano" },
  3: { question: "The more you take, the more you leave behind. What am I?", answer: "footsteps" },
  4: { question: "What can fill a room but takes up no space?", answer: "light" },
  5: { question: "I’m tall when I’m young, and I’m short when I’m old. What am I?", answer: "candle" },
};

