// let game = {}

// game.init = function(){
//     modeButtonsSetup();
//     squaresSetup();
//     reset();
// }

// game.init();

let numSquares = 6;
let colors = [];
let pickedColor;
let squares = document.querySelectorAll('.square'); 
let colorDisplay = document.getElementById('colorDisplay');
let messageDisplay = document.querySelector('#message');
let h1 = document.querySelector('h1');
let resetButton = document.querySelector('#reset');
let modeButtons = document.querySelectorAll('.mode');

init();
 
function init(){
    modeButtonsSetup();
    squaresSetup();
    reset();
}

function modeButtonsSetup(){
    for(let i = 0 ; i < modeButtons.length; i++){
        modeButtons[i].addEventListener('click', function(){
            modeButtons[0].classList.remove('selected');
            modeButtons[1].classList.remove('selected');
            this.classList.add('selected');
            this.textContent === 'Easy' ? numSquares = 3: numSquares = 6;
    
            reset();
        })
    }    

}

function squaresSetup(){
        for(let i = 0; i < squares.length; i++){
        squares[i].addEventListener('click', function(){
        // grab color of clicked square
        let clickedColor = this.style.backgroundColor;
        // compare color to picked color 
        if (clickedColor === pickedColor){
            messageDisplay.textContent = `Correct!`;
            resetButton.textContent = `Play Again?`;
            changeColors(clickedColor);
            h1.style.backgroundColor = clickedColor;
        }else{
            this.style.backgroundColor = '#232323';
            messageDisplay.textContent = `Try Again`;
        }
    })
    
 } 
}


function reset(){
    colors = getRandomColors(numSquares);
    pickedColor = pickColor();
    messageDisplay.textContent = '';
    resetButton.textContent = `New colors`;
    colorDisplay.textContent = pickedColor;
    for(i = 0; i<squares.length; i++){
        if(colors[i]){
            squares[i].style.display = 'block';
            squares[i].style.backgroundColor = colors[i]
        }else{
            squares[i].style.display = 'none';
        }
        squares[i].style.backgroundColor= colors[i];
    }
    h1.style.backgroundColor ='steelblue';
}

resetButton.addEventListener('click', function(){
   reset()
})


 function changeColors(color){
    // loop through all squares 
    for(i = 0; i < squares.length ; i++){
          // change each color to match given color
          squares[i].style.backgroundColor = color;
    }
  
 }

function pickColor(){
    let random = Math.floor(Math.random() * colors.length);
    return colors[random];

}

function getRandomColors(num){
     let arr = [];

     for(i = 0; i < num; i++){
        arr.push(randomColors());
     }
     return arr ; 

     function randomColors(){
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
     }
}