// ----- PLAYER LIST -----
let players = [
    {
        name: "MUHAMMAD ALI RAZA",
        speciality: "RIGHT HAND BATTER & RIGHT-ARM MEDIUM-FAST BOWLER",
        base: 1,
        bid: 1,
        img: "new.png"
    },
    {
        name: "HUSSNAIN",
        speciality: "RHB - TOP ORDER BATSMAN",
        base: 5000,
        bid: 8000,
        img: "https://via.placeholder.com/200x200/2a3f4a/ffffff?text=BABAR"
    },
    {
        name: "Faizan",
        speciality: "LEFT ARM FAST BOWLER",
        base: 4500,
        bid: 7200,
        img: "https://via.placeholder.com/200x200/1d4a5f/ffffff?text=SHAHEEN"
    }
];

let currentPlayerIndex = 0;
let timeLeft = 100;
let timerInterval;
let isTimerPaused = false;  // Timer pause ke liye variable

const timerDisplay = document.getElementById("timer");
const playerImageDiv = document.getElementById("playerImage");
const playerNameSpan = document.getElementById("playerName");
const specialitySpan = document.getElementById("speciality");
const baseSpan = document.getElementById("basePrice");
const currentSpan = document.getElementById("currentBid");
const statusDiv = document.getElementById("statusText");
const celebrationDiv = document.getElementById("celebration");
const unsoldCelebrationDiv = document.getElementById("unsoldCelebration");
const bidInput = document.getElementById("bidAmount");

// Function to add value to current bid
window.addToCurrentBid = function() {
    let addValue = parseFloat(bidInput.value) || 0;
    let currentValue = parseFloat(currentSpan.innerText) || 0;
    let newValue = currentValue + addValue;
    currentSpan.innerText = newValue;
    
    // Add animation effect on bid update
    currentSpan.style.animation = "none";
    currentSpan.offsetHeight;
    currentSpan.style.animation = "zoomIn 0.5s ease";
    
    // Reset timer
    resetTimer();
}

// Initialize first player
function loadPlayer(index) {
    let p = players[index];
    playerNameSpan.innerText = p.name + (p.name.includes('(') ? '' : ' (★)');
    specialitySpan.innerText = p.speciality;
    baseSpan.innerText = p.base;
    currentSpan.innerText = p.bid;
    playerImageDiv.style.backgroundImage = `url('${p.img}')`;
}

loadPlayer(0);

// ----- TIMER -----
function resetTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timeLeft = 100;
    isTimerPaused = false;
    timerDisplay.innerText = timeLeft;
    startTimer();
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (!isTimerPaused && timeLeft > 0) {
            timeLeft--;
            timerDisplay.innerText = timeLeft;
            
            if(timeLeft % 10 === 0) {
                timerDisplay.style.transform = "scale(1.1)";
                setTimeout(() => {
                    timerDisplay.style.transform = "scale(1)";
                }, 200);
            }
        }
    }, 1000);
}

function toggleTimerPause() {
    isTimerPaused = !isTimerPaused;
    // Optional: Timer color change to indicate pause
    if (isTimerPaused) {
        timerDisplay.style.borderColor = "red";
    } else {
        timerDisplay.style.borderColor = "gold";
    }
}

resetTimer();

// ----- KEYBOARD EVENTS -----
document.addEventListener("keydown", function(e) {
    const key = e.key;
    
    // S key - SOLD animation (sirf GIF, text nahi)
    if (key === "s" || key === "S") {
        showSoldAnimation();
    } 
    // N key - UNSOLD animation (sirf GIF, text nahi)
    else if (key === "n" || key === "N") {
        showUnsoldAnimation();
    } 
    // Space key - Timer pause/resume
    else if (key === " ") {
        e.preventDefault(); // Page scroll hone se rokta hai
        toggleTimerPause();
    }
    // Enter key - Next player
    else if (key === "Enter") {
        nextPlayer();
    }
});

// SOLD Animation - Sirf GIF, text nahi
function showSoldAnimation() {
    // UNSOLD GIF band karo
    unsoldCelebrationDiv.style.opacity = "0";
    
    // SOLD GIF show karo
    celebrationDiv.style.opacity = "0.5";
    setTimeout(() => {
        celebrationDiv.style.opacity = "0";
    }, 3000);
}

// UNSOLD Animation - Sirf GIF, text nahi
function showUnsoldAnimation() {
    // SOLD GIF band karo
    celebrationDiv.style.opacity = "0";
    
    // UNSOLD GIF show karo
    unsoldCelebrationDiv.style.opacity = "0.5";
    setTimeout(() => {
        unsoldCelebrationDiv.style.opacity = "0";
    }, 3000);
}

// Next Player function
function nextPlayer() {
    // Dono GIF band karo
    celebrationDiv.style.opacity = "0";
    unsoldCelebrationDiv.style.opacity = "0";

    currentPlayerIndex++;
    if (currentPlayerIndex >= players.length) {
        currentPlayerIndex = 0;
    }

    loadPlayer(currentPlayerIndex);
    resetTimer();
}

window.addEventListener('beforeunload', function() {
    if (timerInterval) clearInterval(timerInterval);
});