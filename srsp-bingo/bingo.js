const bingoCards = [
    "Tour team shoutout",
    "\"We had a 1am call time\"",
    "\"MIZ\"",
    "Tells a joke and nobody laughs",
    "Neck innuendo",
    "Grace the robot",
    "Section slogan",
    "Bad word",
    "Mini Mizzou story",
    "Says something that obviously pisses off Knopps",
    "Heyyy maybe don\'t say this to a large group of people",
    "Breathes into the mic really loudly",
    "Significant other mention",
    "\"I started on the waitlist...\"",
    "Really awkward intro",
    "Bicentennial parade",
    "\"I almost quit...\"",
    "KKΨ, TBS, ΦMA, or SAI shoutout",
    "Section diss",
    "Gasparilla Bowl",
    "Really long speech",
    "Cries",
    "Spot the robot dog",
    "Band bunch",
    "I\'ve never seen this person in my life",
    "\"To keep it short...\" (it was, in fact, not short)",
    "Mentions coming from a different state",
    "Hugs a director",
    "Ireland trip",
    "Mentions weather of a football game",
    "\"Go tigers\"",
    "Marching 4 to 5 through NYC",
    "\"Mizzou wasn\'t my first choice\"",
    "K-State game",
    "Drake Whitman reference",
    "Cotton Bowl",
    "\"I\'ve been here for 5 years...\"",
    "Pre-written speech",
    "Genuinely bad advice",
    "\"It all went by so quick\"",
    "Roommate shoutout",
    "Band camp story",
    "Spirit cup",
    "Texas game",
    "Germany airport",
    "London Tattoo",
    "Pirate token",
    "Something completely unrelated to M2/band",
    "Mentions anything related to gooning",
    "#Making Memories",
    "Corniest thing imaginable"
];
//update to the website you stinking piece of shit


function randomSubset(arr, k) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, k);
}

function generateBoard() {
    let bb = randomSubset(bingoCards, bSize);
    for(let i = 0; i < bSize; i++) {
        board[i].textContent = bb[i];
        board[i].style.setProperty("background-color", "white")
    }
    board[12].textContent = "Free";
    board[12].style.setProperty("background-color", "rgb(253, 183, 25)");
}

function tileFunct(event) {
    if(event.type === "mouseover" && getComputedStyle(this).backgroundColor !== "rgb(253, 183, 25)") {
        this.style.setProperty("background-color", "rgb(255, 223, 165)");
    }

    if(event.type === "mouseout" && getComputedStyle(this).backgroundColor !== "rgb(253, 183, 25)") {
        this.style.setProperty("background-color", "white");
    }

    if(event.type === "click" && getComputedStyle(this).backgroundColor !== "rgb(253, 183, 25)") {
        this.style.setProperty("background-color", "rgb(253, 183, 25)");
    }
}

function resetBoard() {
    for(let i = 0; i < bSize; i++) {
        board[i].style.setProperty("background-color", "white");
    }
    board[12].style.setProperty("background-color", "rgb(253, 183, 25)");
}

function changeBackground() {
    if(!dkBackground) {
        document.body.style.setProperty("background-image", "url(knopps-photo.jpg)");
        document.body.style.setProperty("background-repeat", "repeat");
        document.getElementById("bs").style.setProperty("text-shadow", "-1px 0 1px rgb(253, 183, 25), 0 1px 1px rgb(253, 183, 25), 1px 0 1px rgb(253, 183, 25), 0 -1px 1px rgb(253, 183, 25)");
        dkBackground = true;
    }
    else {
        document.body.style.setProperty("background-image", "none");
        document.body.style.setProperty("background-repeat", "no-repeat");
        document.getElementById("bs").style.setProperty("text-shadow", "none");
        dkBackground = false;
    }
}


const b = document.querySelector(".board").children;
const bSize = 25;
let board = Array.from(b);
generateBoard();


for(let i = 0; i < bSize; i++) {
    board[i].addEventListener("click", tileFunct);
    board[i].addEventListener("mouseover", tileFunct);
    board[i].addEventListener("mouseout", tileFunct);
}


let resetButton = document.getElementById("r-butt");
let newButton = document.getElementById("n-butt");
resetButton.addEventListener("click", resetBoard);
newButton.addEventListener("click", generateBoard);

let dkBackground = false;
let dkButton = document.getElementById("dk-butt");
dkButton.addEventListener("click", changeBackground);
