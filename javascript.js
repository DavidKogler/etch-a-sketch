const container = document.querySelector(".gridContainer");
const gridSize = 16;
const gridWidth = 720;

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