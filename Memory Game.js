let seconds, countDown, currentColor, tileNumbers, squaresArray, tilesLeft, flippings, currentPair, won;
const colors = ["#f00", "#FFA500", "#ff0", "#0f0", "#00f", "#EE82EE", "#FFC1CC", "#964B00"];
const keyframes = [
    {transform: "rotate3d(0, 0, 0, 0deg)"}, {transform: "rotate3d(0, 1, 0, 180deg)"}
];
const options = {
    duration : 1000,
    iterations : 1
};
generateStartScreen("Welcome to memory game!", "Start");

function generateStartScreen(paragraphText, buttonText) {
    let mainScreen = document.createElement("div");
    document.getElementById("actualBody").appendChild(mainScreen);
    mainScreen.setAttribute("id", "startScreen");
    let startingMessage = document.createElement("p");
    mainScreen.appendChild(startingMessage);
    startingMessage.innerText = paragraphText;
    let startingButton = document.createElement("button");
    mainScreen.appendChild(startingButton);
    startingButton.innerText = buttonText;
    startingButton.addEventListener("click", startGame);
    startingButton.setAttribute("id", "startingButton")
}
  
function destroyStartScreen() {
    document.getElementById("startingButton").removeEventListener("click", startGame);
    const startScreen = document.getElementById("startScreen");
    document.getElementById("actualBody").removeChild(startScreen);
}

function startGame() {
    currentColor = 0;
    flippings = 0;
    tileNumbers = [0, 1, 2, 3, 4, 5, 6, 7,8, 9, 10, 11, 12, 13, 14, 15];
    tilesLeft = 16;
    squaresArray = [];
    currentPair = [0, 0];
    won = false;
    startTimer(); 
    generateBoard();
}

function startTimer() {
    seconds = 59;
    updateTimer(seconds + 1);
    countDown = setInterval(countTime, 1000);
    destroyStartScreen();
} 

function countTime() {
    if (seconds > 0) {
        updateTimer(seconds);
        --seconds;
    } else {
        clearInterval(countDown);
        destroyBoard();
        if (won) {
            generateStartScreen("You win!", "Restart");
        } else {
            updateTimer("Time's up!");
            generateStartScreen("Game Over!", "Restart");
        }
    }
}

function updateTimer(message) {
    document.getElementById("time").innerText = message;
}

function generateSquares(gameBoard) {
    for (let i = 0; i < 16; ++i) {
        squaresArray.push(0);
        let square = document.createElement("div");
        gameBoard.appendChild(square);
        square.classList.add("square");
        square.onclick = () => flipASquare(i);
    }
}

function colorSquares() {
    let allSquares = document.querySelectorAll(".square");
    for (let i = 0; i < allSquares.length; ++i) {
        if (i % 2 !== 0) {
            let firstTileIndex = Math.floor(Math.random() * tileNumbers.length);
            let firstTile = tileNumbers[firstTileIndex];
            tileNumbers.splice(firstTileIndex, 1);
            let secondTileIndex = Math.floor(Math.random() * tileNumbers.length); 
            let secondTile = tileNumbers[secondTileIndex];
            tileNumbers.splice(secondTileIndex, 1);
            allSquares[firstTile].style.backgroundColor = colors[currentColor];
            allSquares[secondTile].style.backgroundColor = colors[currentColor];
            squaresArray[firstTile] = colors[currentColor];
            squaresArray[secondTile] = colors[currentColor];
            ++currentColor;
        }
    }
}

function flipSquares() {
    let allSquares = document.querySelectorAll(".square");
    for (let i = 0; i < 16; ++i) {
        allSquares[i].animate(keyframes, options);
        let hide = setTimeout(() => {
            allSquares[i].style.backgroundColor = "#777";
        }, 500);
    }
}

function flipASquare(index) {
    let allSquares = document.querySelectorAll(".square");
    allSquares[index].animate(keyframes, options);
    blockFlippings(allSquares);
    let regainColor = setTimeout(()=> {
        allSquares[index].style.backgroundColor = squaresArray[index];
        ++flippings;
        releaseFlippings(allSquares)
        if (flippings === 1) {
            currentPair[0] = index;
        } else if (flippings === 2) {
            currentPair[1] = index; 
            verifyMatching(allSquares);
        }
    }, 500);
}

function blockFlippings(allSquares) {
    for (let i = 0; i < allSquares.length; ++i) {
        allSquares[i].onclick = null;
    }
}

function releaseFlippings(allSquares) {
    for (let i = 0; i < allSquares.length; ++i) {
        if (allSquares[i].style.backgroundColor === "rgb(119, 119, 119)") {
            allSquares[i].onclick = () => flipASquare(i);
        }
    }
}

function verifyMatching(allSquares) {
    if (String(allSquares[currentPair[0]].style.backgroundColor) === String(allSquares[currentPair[1]].style.backgroundColor)) {
        tilesLeft -= 2;
        if (tilesLeft === 0) {
            won = true;
            seconds = 0; 
        }
        currentPair = [0, 0];
        flippings = 0;
    } else { 
        allSquares[currentPair[0]].animate(keyframes, options);
        allSquares[currentPair[1]].animate(keyframes, options);
        let firstIndex = currentPair[0], secondIndex = currentPair[1];
        allSquares[currentPair[0]].onclick = () => flipASquare(firstIndex);
        allSquares[currentPair[1]].onclick = () => flipASquare(secondIndex);
        let eraseColor = setTimeout(() => { 
            allSquares[currentPair[0]].style.backgroundColor = "#777";
            allSquares[currentPair[1]].style.backgroundColor = "#777";
            currentPair = [0, 0];
            flippings = 0;
        }, 500);
    }   
}

function generateBoard() {
    let gameBoard = document.createElement("div");
    document.getElementById("actualBody").appendChild(gameBoard);
    gameBoard.setAttribute("id", "gameBoard");
    generateSquares(gameBoard);
    colorSquares(); 
    flipSquares();
}

function destroyBoard() {
    let gameBoard = document.getElementById("gameBoard");
    document.getElementById("actualBody").removeChild(gameBoard);
}