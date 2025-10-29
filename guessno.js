let gameNum = 20;
let userNum = prompt("Guess the Number:");

while(userNum != gameNum)
{
    userNum = prompt("You have entered wrong number. Guess Number Again: ");
}

alert("congratulation, you entered the right number");