const container = document.querySelector(".gridContainer");
const btnSize = document.querySelector(".btnSize");
const initialSize = 16;
const gridWidth = 720;

let gridSize = initialSize;
btnSize.addEventListener("click", () => setGridSize());

function setGridSize() {
    let userInput = prompt("Please enter new grid size (max. 100)", 100);
    
    if (!isNaN(userInput) && userInput <= 100 && userInput >= 1) {
        gridSize = userInput;
        clearGrid();
        drawGrid(gridSize);
    } else {
        alert("Invalid entry!\nPlease ensure you enter a number between 1 and 100");
    }
}

function drawGrid(gridSize) {
    container.re

    for (i = 0; i < gridSize; i++) {
        const rowContainer = document.createElement("div");
        rowContainer.classList.add("rowContainer");
        
        for (j = 0; j < gridSize; j++) {
            const element = document.createElement("div");
            element.classList.add("gridElement")
            element.addEventListener("mouseenter", () => element.classList.add("hoverEffect"));
            element.style.height = (gridWidth / gridSize) + `px`;
            element.style.width = element.style.height;
            
            rowContainer.appendChild(element);
        }
        
        container.appendChild(rowContainer);
    }
}

function clearGrid() {
    container.querySelectorAll("*").forEach(child => child.remove());
}

drawGrid(gridSize);