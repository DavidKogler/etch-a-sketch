const container = document.querySelector(".gridContainer");
const gridSize = 16;

for (i = 0; i < gridSize; i++) {
    const rowContainer = document.createElement("div");
    rowContainer.classList.add("rowContainer");
    
    for (j = 0; j < gridSize; j++) {
        const element = document.createElement("div");
        element.classList.add("gridElement")
        element.addEventListener("mouseenter", () => element.classList.add("hoverEffect"));
        
        rowContainer.appendChild(element);
    }
    
    
    container.appendChild(rowContainer);
}