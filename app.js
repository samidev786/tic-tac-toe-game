var btns = document.querySelectorAll(".playBtn");
var btnArr = Array.from(btns);
var resetBtn = document.getElementById("reset")
let turn0 = false
var winner = "";
var a,b,c;
var newel;
var body = document.getElementById("body")
var winPatterns = [
     [0,1,2],
     [3,4,5],
     [6,7,8],
     [0,3,6],
     [1,4,7],
     [2,5,8],
     [0,4,8],
     [2,4,6]
]

btnArr.forEach((btn,idx,Arr)=>{
    btn.addEventListener("click",()=>{
        if(turn0 == false){
            btn.innerText = "X"
            turn0 = true
            btn.disabled = true
        }
        else if(turn0){
            btn.innerText = "O"
            turn0 = false
            btn.disabled = true
        }
        checkWinner();
    })

})
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        let pos1Val = btnArr[a].innerText;
        let pos2Val = btnArr[b].innerText;
        let pos3Val = btnArr[c].innerText;

        if (pos1Val !== "" && pos1Val === pos2Val && pos2Val === pos3Val) {
            winner = pos1Val;
            console.log(`winner is ${pos1Val}`);
            
        }
    }

    // Message banane ke liye ek hi element
    let newel = document.createElement("h1");

    if (winner !== "") {
        btns.forEach((btn) => {
            btn.disabled = true;
        });
        newel.innerText = `🎉 Congratulation! Winner is ${winner}`;
        body.prepend(newel);
    } else {
        let allFilled = btnArr.every((btn) => btn.innerText !== "");
        if (allFilled) {
            newel.innerText = "😮 Game Draws";
            body.prepend(newel);
        }
    }
};

resetBtn.addEventListener("click",()=>{
    turn0 = false;
    winner = ""
    for(let btn of btnArr){
        btn.innerText = ""
        btn.disabled = false
    }

   let oldMsg = document.querySelector("h1")
   oldMsg.remove();
})
