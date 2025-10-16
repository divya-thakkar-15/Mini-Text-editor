let bold = document.getElementById("bold");
let italic = document.getElementById("italic");
let uppercase = document.getElementById("uppercase");
let lowercase = document.getElementById("lowercase");
let capitalize = document.getElementById("capitalize");
let left = document.getElementById("left");
let center = document.getElementById("center");
let right = document.getElementById("right");
let undoBtn = document.getElementById("undo");
let redoBtn = document.getElementById("redo");
let downloadBtn = document.getElementById("download");
let input = document.getElementById("input");


let undoStack = [];
let redoStack = []; 


input.addEventListener("input",()=>{
    undoStack.push(input.innerHTML);
    redoStack=[];
})
undoBtn.addEventListener("click",()=>{
    if(undoStack.length>0){
        redoStack.push(input.innerHTML)
        input.innerHTML=undoStack.pop();
    }
})
redoBtn.addEventListener("click",()=>{
    if(redoStack.length>0){
        undoStack.push(input.innerHTML)
        input.innerHTML=redoStack.pop();
    }
})

bold.addEventListener("click",()=>{
    input.style.fontWeight="bold"
})
italic.addEventListener("click",()=>{
    input.style.fontStyle="italic"
})
uppercase.addEventListener("click",()=>{
    input.style.textTransform="uppercase"
})
lowercase.addEventListener("click",()=>{
    input.style.textTransform="lowercase"
})
capitalize.addEventListener("click",()=>{
    input.style.textTransform="capitalize"
})
left.addEventListener("click",()=>{
    input.style.textAlign="left"
})
center.addEventListener("click",()=>{
    input.style.textAlign="center"
})
right.addEventListener("click",()=>{
    input.style.textAlign="right"
})
downloadBtn.addEventListener("click", () => {
  const textContent = input.innerText; 
  const blob = new Blob([textContent], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "myText.txt";
  link.click();
  URL.revokeObjectURL(link.href);
});