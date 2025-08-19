let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")
let homeCount = 0
let guestCount = 0
let homeWin = document.getElementById("homeWinner")
let guestWin = document.getElementById("guestWinner")
let winnerStatement = document.getElementById("WinnerStatement")


function add1Home(){
    homeCount += 1
    homeEl.textContent = homeCount
    highlightLeader();
}

function add2Home(){
    homeCount += 2
    homeEl.textContent = homeCount
    highlightLeader();
}

function add3Home(){
    homeCount += 3
    homeEl.textContent = homeCount
    highlightLeader();
}

function add1Guest(){
    guestCount += 1
    guestEl.textContent = guestCount
    highlightLeader();
}

function add2Guest(){
    guestCount += 2
    guestEl.textContent = guestCount
    highlightLeader();
}

function add3Guest(){
    guestCount += 3
    guestEl.textContent = guestCount
    highlightLeader();
}

function scoreReset(){
    homeEl.textContent = 0
    guestEl.textContent = 0
    homeCount = 0
    guestCount = 0
    highlightLeader();
}

function highlightLeader() {
  if (homeCount > guestCount) {
    homeWin.classList.add('leader');
    guestWin.classList.remove('leader');
    winnerStatement.textContent = "The Home Team are Winning!";
  }
  if (guestCount > homeCount) {
    guestWin.classList.add('leader');
    homeWin.classList.remove('leader');
    winnerStatement.textContent = "The Guests Team are Winning!";
  }
  if (guestCount === homeCount){
    homeWin.classList.remove('leader');
    guestWin.classList.remove('leader');
    winnerStatement.textContent = "It's a Tie!";
  }
  
  if (guestCount === 0 && homeCount === 0){
    homeWin.classList.remove('leader');
    guestWin.classList.remove('leader');
    winnerStatement.textContent = "No Score Yet";
  }
}