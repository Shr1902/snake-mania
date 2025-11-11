// Game Contants and Variables
let inputDir = {x:0,y:0};
const foodSound = new Audio('food.mp3');
const gameOverSound = new Audio('gameover.mp3');
const moveSound = new Audio('move1.wav');
const musicSound = new Audio('game.mp3');
let speed=5;
let score=0;
let lastPaintTime=0;
let snakeArr = [
    {x:13,y:15}
]
 food = {x:6,y:7};



//Game Functions
function main(ctime){
    window.requestAnimationFrame(main);
    // console.log(ctime);
    if((ctime-lastPaintTime)/1000<1/speed){
        return;
    }
    lastPaintTime=ctime;
    gameEngine();


}
function isCollide(snake){
    //if you bump into yourself
    for(let i=1; i<snakeArr.length;i++ ){
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
            return true;
        }
    }
    //if you bump into the wall
    if(snake[0].x >= 18 || snake[0].x <=0 || snake[0].y >= 18|| snake[0].y <=0){
        return true;
    }
}
function gameEngine(){
    // Part 1: updating the snake array and food
    if(isCollide(snakeArr)){
        musicSound.pause();
        gameOverSound.currentTime = 0; // ensure it plays from start
        gameOverSound.play();
        inputDir = {x:0, y:0};
        // alert("Game Over. Press any key to play again!");
        // snakeArr =  [{x:13,y:15}];
        // musicSound.play();
        // score = 0;
        // wait 500ms to reset, so sound actually plays when hit happens
    setTimeout(()=>{
        snakeArr = [{x:13,y:15}];
        score = 0;
        
    }, 500);

       return;
}
    

    //If you have eaten the food, increment the score and regenerate the food
    if(snakeArr[0].y ===food.y && snakeArr[0].x==food.x){
        foodSound.play();
        score+=1;
        if(score>highscoreval){
            highscoreval = score;
            localStorage.setItem("highscore",JSON.stringify(highscoreval))
            highscoreBox.innerHTML = "High Score:" + highscoreval;
        }
        scoreBox.innerHTML = "Score: " + score;
        snakeArr.unshift({x:snakeArr[0].x+inputDir.x,y:snakeArr[0].y+inputDir.y})
        let a = 2;
        let b = 16;
        food = {x: Math.round(a+(b-a)*Math.random()), y: Math.round(a+(b-a)*Math.random())}
    }

    //Moving the snake
    for(let i=snakeArr.length - 2;i>=0; i--) {
        
        snakeArr[i+1] = {...snakeArr[i]};
    }

    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;



    //part 2: Render the snake and food

    //Render the snake 
    board.innerHTML = "";
    snakeArr.forEach((e,index)=>{
    snakeElement = document.createElement('div');
    snakeElement.style.gridRowStart = e.y;
    snakeElement.style.gridColumnStart = e.x;

    if(index == 0){
        snakeElement.classList.add('head');

        // ✅ Rotate snake head by direction
        if (inputDir.x === 1 && inputDir.y === 0) {
            snakeElement.style.transform = "rotate(0deg) scale(1.1)";
        } else if (inputDir.x === -1 && inputDir.y === 0) {
            snakeElement.style.transform = "rotate(180deg) scale(1.1)";
        } else if (inputDir.x === 0 && inputDir.y === -1) {
            snakeElement.style.transform = "rotate(270deg) scale(1.1)";
        } else if (inputDir.x === 0 && inputDir.y === 1) {
            snakeElement.style.transform = "rotate(90deg) scale(1.1)";
        }

    } else {
        snakeElement.classList.add('snake');
    }

    board.appendChild(snakeElement);
});


    
     //Render the food
    foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    board.appendChild(foodElement);
    

}


//Main Logic starts here
// musicSound.play();
let highscore = localStorage.getItem("highscore");
if(highscore === null){
    highscoreval =0;
    localStorage.setItem("highscore",JSON.stringify(highscoreval))
}
else{
    highscoreval =JSON.parse(highscore);
    highscoreBox.innerHTML = "High Score:" + highscore;
}
window.requestAnimationFrame(main);
window.addEventListener('keydown',e=>{
    // Start music only when game is not currently moving
    if(inputDir.x === 0 && inputDir.y === 0){
        musicSound.currentTime = 0;
        musicSound.play();
    }
    moveSound.play();
    switch(e.key){
        case "ArrowUp":
            console.log("ArrowUp");
            inputDir.x= 0;
            inputDir.y=-1 ;
            break;
        
        case "ArrowDown":
            console.log("ArrowDown");
            inputDir.x= 0;
            inputDir.y= 1;
            break;

        case "ArrowLeft":
            console.log("ArrowLeft");
            inputDir.x= -1;
            inputDir.y= 0;
            break;

        case "ArrowRight":
            console.log("ArrowRight");
            inputDir.x= 1;
            inputDir.y= 0;
            break;
        default:
            break;
    }

})



