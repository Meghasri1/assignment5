let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns

document.getElementById('next-lbl').innerText = nextPlayer;
//initalize the game by setting the value inside next-lbl to nextPlayer
//hint: you could use innerText for this 

//This call will create the buttons needed for the gameboard.
createGameBoard()

function createGameBoard()
{
    // Programatically add a button with square brackets enclosing an empty space to each cell in the gameboard
   const cells = document.querySelectorAll('#gameboard td, .cell')

   if(cells.length === 0){
    const host = document.getElementById('gameboard');
    for(let i=0;i<9;i++){
        const btn = document.createElement('button');
        btn.innerText = '[ ]';
        host.appendChild(btn);
    }
   }else{
        cells.forEach(cell =>{
            const btn = document.createElement('button');
            btn.innerText = '[ ]';
            cell.appendChild(btn);
        });
   }
    // Programatically add 'takeCell' as an event listener to all the buttons on the board
    let btns = document.querySelectorAll('button');

    for (let i=0; i<btns.length; i++)
    {
        /*
            Assign an event listener to each of the buttons in btns.
            The event to listen for should be 'click'. You will need to pass 
            the event to takeCell. Review the slides for the trick on how to ]
            pass a parameter.
        */
       btns[i].addEventListener('click', (e)=> takeCell(e));
    }

}

// This function will be used to respond to a click event on any of the board buttons.
function takeCell(event)
{
    const btn = event.currentTarget;
    /*
        When the button is clicked, the space inside its square brackets is replaced by the value in the nextPlayer before switching it
    */
   btn.innerText = `[${nextPlayer}]`;

    // Make sure the button is clickable only once (I didn't mention how to do that, look it up :) )
    btn.disabled = true;
    // Check if the game is over
    nextPlayer = nextPlayer === 'X'? 'O':'X';
    document.getElementById('next-lbl').innerText = nextPlayer;
    if (isGameOver())
    {
        document.getElementById('game-over-lbl').innerHTML = '<h1>Game Over</h1>';
        // let the label with the id 'game-over-lbl' display the words 'Game Over' inside <h1> element
    }

    // I'll leave declaring the winner for your intrinsic motivation, it's not required for this assignment 
}

function isGameOver()
{
    const btns = document.querySelectorAll('#gameboard button');
    return Array.from(btns).every(b => b.disabled);
    // This function returns true if all the buttons are disabled and false otherwise 
}
