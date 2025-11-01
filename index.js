const imageOne = document.getElementsByClassName("img1")[0];
const imageTwo = document.getElementsByClassName("img2")[0];

const randomNum1 = Math.floor(Math.random() * 6) + 1;
const randomNum2 = Math.floor(Math.random() * 6) + 1;

const imageOneSrc = "images/dice" + randomNum1 + ".png";
const imageTwoSrc = "images/dice" + randomNum2 + ".png";

imageOne.setAttribute("src", imageOneSrc);
imageTwo.setAttribute("src", imageTwoSrc);

if (randomNum1 > randomNum2) {
  document.querySelector("h1").innerHTML= "player 1 wins";
} else if (randomNum1 < randomNum2) {
  document.querySelector("h1").innerHTML="player 2 wins";
} else {
  document.querySelector("h1").innerHTML = "draw";
}
