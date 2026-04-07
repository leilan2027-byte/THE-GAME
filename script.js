console.log("Script Started");

//
let currentNum = 1;

function start() {
    console.log("click");
    //console.log(Math.random() * window.innerWidth)
    startLevel1();

}
function startLevel1() {
    currentNum = 1;
    level = 1;
    setTimeout(createCircle, 500, 1);
    setTimeout(createCircle, 1000, 2);
    setTimeout(createCircle, 1500, 3);
}

function startLevel2() {
    currentNum = 1;
    level = 2;
    setTimeout(createCircle, 500, 1);
    setTimeout(createCircle, 1000, 2);
    setTimeout(createCircle, 1500, 3);
    setTimeout(createCircle, 2000, 4);
    setTimeout(createCircle, 2500, 5);
}


function createCircle(num) {
    //
    let circle = document.createElement("div");


    circle.innerText = num;
    circle.style.width = "100px";
    circle.style.height = "100px";
    circle.style.backgroundColor = "red";
    circle.style.borderRadius = "50%";
    circle.style.textAlign = "center";
    circle.style.alignContent = "center";
    circle.style.color = "white";
    circle.style.fontSize = "30px";
    //
    circle.style.position = "absolute";
    circle.style.left = getRandomX() + "px";
    circle.style.top = getRandomY() + "px";

    document.body.appendChild(circle)
    circle.addEventListener("click",checkForRemove);
    
}

function getRandomX() {
    let randX = Math.random() * (window.innerWidth - 100);
    return randX;
}

function getRandomY() {
    let randY = Math.random() * (window.innerHeight - 100);
    return randY;
}

//
function checkForRemove(event) {
    let circle = event.target;
    console.log(circle.innerText);
    if (circle.innerText == currentNum) { 
        circle.remove();
        currentNum++;
        if (currentNum == 4 && level1 == 2) {
            startLevel2();
        }
        else if (currentNum == 6 && level1 == 2) {
            startlevel3();
        }
    }
}
