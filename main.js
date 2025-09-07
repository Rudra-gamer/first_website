// Store a reference to the <h1> in a variable
const Heading = document.querySelector("h1");
// Update the text content of the <h1>
Heading.textContent = "Hello world!";
const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "https://cdn.whatismybrowser.com/prod-website/static/main/images/icons/firefox.png") {
        myImage.setAttribute("src", "https://upload.wikimedia.org/wikipedia/commons/8/84/Mozilla_Firefox_3.5_logo.png");
    } else {
        myImage.setAttribute("src", "https://cdn.whatismybrowser.com/prod-website/static/main/images/icons/firefox.png");
    }
});
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
  }
}


if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
// Add a click event listener to the button