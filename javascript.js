const container = document.querySelector(".gridContainer");

for (i = 0; i < 4; i++) {
    const rowContainer = document.createElement("div");
    rowContainer.classList.add("rowContainer");
    
    for (j = 0; j < 4; j++) {
        const element = document.createElement("div");
        element.classList.add("gridElement")
        
        rowContainer.appendChild(element);
    }
    
    
    container.appendChild(rowContainer);
}