const container = document.querySelector("container")
const game = document.querySelector("#game")
const boxes = document.querySelectorAll(".box")
const msg = document.querySelector(".msg")
const msgcontainer = document.querySelector(".msg-container")
const reset = document.querySelector("#reset-btn")
const newbtn = document.querySelector("#new-btn")

let turno = true; // it is state halat

let winningpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [3,4,8],
    [2,4,6]

];

const resetgame = () => { // he function aye
    turno = true;// he state matlab wari turn turno ji aye  
    enableboxes();
    msgcontainer.classList.add("hide")
}

boxes.forEach((box)=>{
box.addEventListener("click",()=>{
if (turno){
    box.innerText = "o"
    turno = false;
}else{
    box.innerText = "x"
    turno = true;

}
box.disabled = true;
checkwinner();

})

})

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true
    }
}

const enableboxes = () => {
    for(let box1 of boxes){
        box1.disabled = false
        box1.innerText = "" ;
    }
} 

const showwinner = (winner) => {
msg.innerText = `congratulations the winner is ${winner}`
msgcontainer.classList.remove("hide")
disableboxes()
}


const checkwinner = () => {
    for(let pattern of winningpatterns){
        const postval1 = boxes[pattern[0]].innerText;
        const postval2 = boxes[pattern[1]].innerText;
        const postval3 = boxes[pattern[2]].innerText;
        if(postval1 != "" && postval2 != "" && postval3 != "")
         if(postval1===postval2 && postval2===postval3)   
           showwinner(postval1)                        
    };
};

newbtn.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);