let mode = "easy"
let gameOn = false
let UserTurn = true
let UserWin = false
let U_score = 0
let CompTurn = false
let CompWin = false
let C_score = 0
let UserC = []
let CompC = []
let msg = document.querySelector("#msg")
let boxes = document.querySelectorAll(".box")
let reset = document.querySelector("#reset")
let user_score = document.querySelector("#user-score")
let comp_score = document.querySelector("#comp-score")
let message_box = document.querySelector(".msg")
let gamemode_display = document.querySelector(".gamemode")
let gamemode_box = document.querySelector(".GAMEMODE")
let move_sound = new Audio("sound/move.wav")
let loose_sound = new Audio("sound/loose.wav")
let win_sound = new Audio("sound/win.wav")
let computerTimer = null;
let win = [[1,2,3],
[4,5,6],
[7,8,9],
[1,4,7],
[2,5,8],
[3,6,9],
[1,5,9],
[3,5,7]]
let easy = document.querySelector(".easy")
let medium = document.querySelector(".medium")
let hard = document.querySelector(".hard")

move_sound.volume = 0.5
loose_sound.volume = 0.8
win_sound.volume =0.8

let play_sound = (sound) => {
    sound.play().catch(error => {
        console.log("error sound not found",error.message)
    })
}

let Gmode = () => {
    if (!gameOn){
        easy.addEventListener("click" , () => {
            mode = "easy"
            gamemode_display.innerHTML = "<h4>GAMEMODE = EASY </h4>"
            play_sound(move_sound)
        })

        medium.addEventListener("click" , () => {
            mode = "medium"
            gamemode_display.innerHTML = "<h4>GAMEMODE = MEDIUM </h4>"
            play_sound(move_sound)
        })

        hard.addEventListener("click" , () => {
            mode = "hard"
            gamemode_display.innerHTML = "<h4>GAMEMODE = HARD </h4>"
            play_sound(move_sound)
        })
}}

let compPlay = (choice) => {
    msg.innerText = "Computer is moving...";
    
    const available = Array.from(
            { length: 9 }, (_, i) => i + 1
        ).filter(n =>
            !UserC.includes(n) && !CompC.includes(n)
        );

    computerTimer = setTimeout(() => {

        if (available.length === 0) return;

        

        const choose = choice

        console.log("computer ", choose)
        CompC.push(choose);
        play_sound(move_sound)

        boxes[choose - 1].innerHTML =
            '<img src="images/circle.png" alt="Circle" class="img">';

    check_winner(UserC, CompC);

    CompTurn = false;

    if (CompWin || UserC.length + CompC.length === 9)
        return;

    UserTurn = true;
    msg.innerText = "Play your move";
    }, 1500);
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
        gameOn = false

        setTimeout(() => {
            play_sound(win_sound)
        },800)

    } else if (hasWon(CompC)) {
        msg.innerText = "COMPUTER WINS!";
        CompWin = true
        C_score +=1 
        comp_score.innerText = C_score
        message_box.style.backgroundColor = "#9e2a2b"
        gameOn = false

        setTimeout(() => {
            play_sound(loose_sound)
        },800)

    } else if (UserC.length + CompC.length === 9) {
        play_sound(loose_sound)
        msg.innerText = "DRAW!";
        gameOn = false
    }
}

let userPlay = () =>{
    boxes.forEach((el) => {
        let number = Number(el.id)
        el.addEventListener("click" , () => {

            if (!UserTurn || UserWin || CompWin){ return};
            if (UserC.includes(number) || CompC.includes(number)) {return};

            gameOn = true
            UserC.push(number)
            play_sound(move_sound)
            check_winner(UserC , CompC)

            console.log("User choosed " ,UserC)
            el.innerHTML = '<img src="images/cross.jpeg" alt="Cross" class="img">';

            if (UserWin || UserC.length + CompC.length === 9){return};
                
            UserTurn = false;
            CompTurn = true;

            if(mode === "easy"){
            compPlay(easy_choice());
            } else if (mode ==="medium"){
                compPlay(medium_choice())
            }else{
                compPlay(hard_choice())
            }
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
        gameOn = false;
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

    }
} 

let play_game = () => {
    UserTurn = true;
    CompTurn = false
    msg.innerText = "Play your move";

    Gmode()
    userPlay();
    res();
};

let easy_choice = () => {

    const available = Array.from(
            { length: 9 }, (_, i) => i + 1
        ).filter(n =>
            !UserC.includes(n) && !CompC.includes(n)
        );


    return available[
        Math.floor(Math.random() * available.length)
    ];}

let medium_choice = () => {

    const available = Array.from(
            { length: 9 }, (_, i) => i + 1
        ).filter(n =>
            !UserC.includes(n) && !CompC.includes(n)
        );

    //if win
    for(const box of available){
        if((hasWon([...CompC,box]))){
            return box;
        }}

    // if block 
    for(const box of available){
        if((hasWon([...UserC,box]))){
            return box;
    }

    // center 
    if(available.includes(5)){
        return 5;
    }

    //corner
    let corners = [1,3,7,9].filter(n => 
        available.includes(n)
    )
    if (corners.length > 0) {
        return corners[
            Math.floor(Math.random() * corners.length)
        ];
    }

    //left
    return available[
        Math.floor(Math.random() * available.length)
    ];

}}

function minimax(userMoves, compMoves, isComputerTurn, depth) {

    // Check whether the game has ended
    if (hasWon(compMoves)) {
        return 10 - depth;
    }

    if (hasWon(userMoves)) {
        return depth - 10;
    }

    if (userMoves.length + compMoves.length === 9) {
        return 0;
    }

    // Find all empty cells
    const available = Array.from(
        { length: 9 }, (_, i) => i + 1
    ).filter(n =>
        !userMoves.includes(n) && !compMoves.includes(n)
    );

    if (isComputerTurn) {
        let bestScore = -Infinity;

        for (const cell of available) {
            const score = minimax(
                userMoves,
                [...compMoves, cell],
                false,
                depth + 1
            );

            bestScore = Math.max(bestScore, score);
        }

        return bestScore;
    } else {
        let bestScore = Infinity;

        for (const cell of available) {
            const score = minimax(
                [...userMoves, cell],
                compMoves,
                true,
                depth + 1
            );

            bestScore = Math.min(bestScore, score);
        }

        return bestScore;
    }
}

function hard_choice() {

    const available = Array.from(
        { length: 9 }, (_, i) => i + 1
    ).filter(n =>
        !UserC.includes(n) && !CompC.includes(n)
    );

    let bestScore = -Infinity;
    let bestMove = null;

    for (const cell of available) {

        const score = minimax(
            UserC,[...CompC, cell],false,0
        );

        if (score > bestScore) {
            bestScore = score;
            bestMove = cell;
        }
    }

    return bestMove;
}

play_game();
