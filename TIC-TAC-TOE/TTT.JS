let UserTurn = true
let UserWin = false
let U_score = 0
let CompTurn = false
let CompWin = false
let C_score = 0
let UserC = []
let CompC = []
let win = [[1,2,3],
[4,5,6],
[7,8,9],
[1,4,7],
[2,5,8],
[3,6,9],
[1,5,9],
[3,5,7]]
let msg = document.querySelector("#msg")
let boxes = document.querySelectorAll(".box")
let reset = document.querySelector("#reset")
let user_score = document.querySelector("#user-score")
let comp_score = document.querySelector("#comp-score")
let message_box = document.querySelector(".msg")



let computerTimer = null;

let compPlay = () => {
    msg.innerText = "Computer is moving...";

    computerTimer = setTimeout(() => {
        const available = Array.from(
            { length: 9 }, (_, i) => i + 1
        ).filter(n =>
            !UserC.includes(n) && !CompC.includes(n)
        );

        if (available.length === 0) return;

        const choice = available[
            Math.floor(Math.random() * available.length)
        ];

        CompC.push(choice);

        boxes[choice - 1].innerHTML =
            '<img src="circle.png" alt="Circle" class="img">';

        check_winner(UserC, CompC);

        CompTurn = false;

        if (CompWin || UserC.length + CompC.length === 9)
            return;

        UserTurn = true;
        msg.innerText = "Play your move";
    }, 2000);
};

const hasWon = moves =>
    win.some(combo =>
        combo.every(cell => moves.includes(cell))
    );

let check_winner = ( UserC , CompC) => {
    
    if (hasWon(UserC)) {
        msg.innerText = "USER WINS!";
        UserWin = true
        U_score += 1
        user_score.innerText = U_score
        message_box.style.backgroundColor = "#ccd5ae"

    } else if (hasWon(CompC)) {
        msg.innerText = "COMPUTER WINS!";
        CompWin = true
        C_score +=1 
        comp_score.innerText = C_score
        message_box.style.backgroundColor = "#9e2a2b"

    } else if (UserC.length + CompC.length === 9) {
        msg.innerText = "DRAW!";
    }
}

let userPlay = () =>{
    boxes.forEach((el) => {
        let number = Number(el.id)
        el.addEventListener("click" , () => {
            if (!UserTurn || UserWin || CompWin){ return};
            if (UserC.includes(number) || CompC.includes(number)) {return};

            UserC.push(number)
            check_winner(UserC , CompC)
            console.log("User choosed " ,UserC)
            el.innerHTML = '<img src="cross.jpeg" alt="Cross" class="img">';

            if (UserWin || UserC.length + CompC.length === 9){return};
                
            UserTurn = false;
            CompTurn = true;

            compPlay();
        })
    })

};

let res = () => {
   computerTimer = null;

    reset.addEventListener("click", () => {
        clearTimeout(computerTimer);

        UserC = [];
        CompC = [];
        UserTurn = true;
        CompTurn = false;
        UserWin = false;
        CompWin = false;
        message_box.style.backgroundColor = "#4a4e69"

        boxes.forEach(box => {
            box.innerHTML = "";
        });

        msg.innerText = "Play your move";
    });
    }

let check_draw = (UserC,CompC,UserTurn,CompTurn,UserWin,CompWin) =>{
    if (UserC.length +CompC.length === 9  && UserWin === false && CompWin === false ){
        UserTurn = true
        CompTurn = false
        res()

    }
} 


let play_game = () => {
    UserTurn = true;
    CompTurn = false;
    msg.innerText = "Play your move";

    userPlay();
    res();
};

play_game();
