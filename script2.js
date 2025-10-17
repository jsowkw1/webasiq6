document.addEventListener("DOMContentLoaded", () => {

  const paragraph = document.getElementById("text-paragraph");
  const changeTextBtn = document.getElementById("change-text-btn");

  changeTextBtn.addEventListener("click", () => {
  
    paragraph.textContent = "I don't like writing back-end code!";
    
    console.log("Paragraph text changed.");
  });

  const styleBox = document.getElementById("style-box");
  const boxText = document.getElementById("box-text");
  const bgColorBtn = document.getElementById("bg-color-btn");
  const incFontBtn = document.getElementById("increase-font-btn");
  const decFontBtn = document.getElementById("decrease-font-btn");
  const resetBtn = document.getElementById("reset-style-btn");

  let currentFontSize = 16;
  boxText.style.fontSize = currentFontSize + "px";

  const colors = ["#ffe4e1", "#e6f7ff", "#e8ffe6", "#fff7e6", "#f2e6ff"];
  let colorIndex = 0;

  bgColorBtn.addEventListener("click", () => {
    colorIndex = (colorIndex + 1) % colors.length;
    styleBox.style.backgroundColor = colors[colorIndex];
    console.log("Background color changed to:", colors[colorIndex]);
  });

  incFontBtn.addEventListener("click", () => {
    currentFontSize += 2; 
    boxText.style.fontSize = currentFontSize + "px";
    console.log("Font size increased to", currentFontSize + "px");
  });

  decFontBtn.addEventListener("click", () => {
    currentFontSize = Math.max(10, currentFontSize - 2);
    boxText.style.fontSize = currentFontSize + "px";
    console.log("Font size decreased to", currentFontSize + "px");
  });

  resetBtn.addEventListener("click", () => {
    colorIndex = 0;
    styleBox.style.backgroundColor = ""; 
    currentFontSize = 16;
    boxText.style.fontSize = currentFontSize + "px";
    console.log("Styles reset.");
  });

});

const addItemButton = document.getElementById("add-item-btn");
const removeItemButton = document.getElementById("remove-item-btn");
const itemList = document.getElementById("item-list");

addItemButton.addEventListener("click", function() {
  const newItem = document.createElement("li");
  const itemCount = itemList.children.length + 1;
  newItem.textContent = "Item " + itemCount;
  itemList.appendChild(newItem);
});

removeItemButton.addEventListener("click", function() {
  if (itemList.lastElementChild) {
    itemList.removeChild(itemList.lastElementChild);
  } else {
    alert("No more items to remove!");
  }
});

const colorBox = document.getElementById("color-box");

colorBox.addEventListener("mouseover", function() {
  colorBox.style.backgroundColor = "orange";
});

colorBox.addEventListener("mouseout", function() {
  colorBox.style.backgroundColor = "lightblue";
});

const textInput = document.getElementById("text-input");
const display = document.getElementById("display");

textInput.addEventListener("keyup", function() {
  display.textContent = textInput.value;
});

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("calc-result");

document.getElementById("add").addEventListener("click", function() {
  result.textContent = Number(num1.value) + Number(num2.value);
});

document.getElementById("subtract").addEventListener("click", function() {
  result.textContent = Number(num1.value) - Number(num2.value);
});

document.getElementById("multiply").addEventListener("click", function() {
  result.textContent = Number(num1.value) * Number(num2.value);
});

document.getElementById("divide").addEventListener("click", function() {
  if (Number(num2.value) === 0) {
    result.textContent = "Error: Division by zero!";
  } else {
    result.textContent = Number(num1.value) / Number(num2.value);
  }
});
