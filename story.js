const storyText = document.getElementById('story-text'); 
const choicesContainer = document.getElementById('choices'); 
let playerName = ""; 
 
function displayStory(text, choices) { 
    storyText.textContent = text; 
    choicesContainer.innerHTML = ''; 
    choices.forEach(choice => { 
        const button = document.createElement('button'); 
        button.textContent = choice.text; 
        button.onclick = () => choice.next(); 
        choicesContainer.appendChild(button); 
    }); 
} 
 
function startGame() { 
    playerName = prompt("Welcome, traveler! What is your name?"); 
    if (!playerName) playerName = "Traveler"; 
    displayStory( 
        `Hello, ${playerName}! You find yourself at a crossroads.`, 
        [ 
            { text: "Go left", next: leftPath }, 
            { text: "Go right", next: rightPath } 
        ] 
    ); 
} 
 
function leftPath() { 
    displayStory( 
        "You chose the left path. It leads to a dark cave.", 
        [ 
            { text: "Enter the cave", next: enterCave }, 
            { text: "Return to the crossroads", next: () => crossroads(playerName) } 
        ] 
    ); 
} 
 
function rightPath() { 
    displayStory( 
        "You chose the right path. It leads to a sunny meadow with a river.", 
        [ 
            { text: "Cross the river", next: crossRiver }, 
            { text: "Follow it downstream", next: followRiver } 
        ] 
    ); 
} 
 
function enterCave() { 
    displayStory( 
        "The cave is filled with bats! You run back to the crossroads.", 
        [ 
            { text: "Go back to the crossroads", next: () => crossroads(playerName) } 
        ] 
    ); 
} 
 
function crossRiver() { 
    displayStory( 
        "You try to cross but the current is too strong. The river washes you away. The end.", 
        [ 
            { text: "Start over", next: startGame } 
        ] 
    ); 
} 
 
function followRiver() { 
    displayStory( 
        "You follow the river downstream and find a beautiful village. You live happily ever after! The end.", 
        [ 
            { text: "Start over", next: startGame } 
        ] 
    ); 
} 
 
// A simple crossroads function to be reusable. 
function crossroads() { 
    displayStory( 
        `You are back at the crossroads, ${playerName}.`, 
        [ 
            { text: "Go left", next: leftPath }, 
            { text: "Go right", next: rightPath } 
        ] 
    ); 
} 
 
startGame(); 