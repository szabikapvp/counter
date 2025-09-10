const p = document.querySelector(".num1");
const numText = document.querySelector(".num");
const addButtons = document.getElementsByClassName("add-button");

function randNum(max) {
    let num = Math.floor(Math.random() * max);
    p.innerHTML = `A szám <b>${num % 2 == 0 ? "páros" : "páratlan"}</b> (${num})`;
}

const newNum = () => randNum(10);

randNum(10);

const isHappy = () => {
    const value = document.querySelector("h1").textContent;
    console.log(value);
    document.querySelector("h1").textContent = value == "🙂" ? "🙃" : "🙂";
}

const add = (amount) => {

    let value = numText.textContent * 1
    numText.textContent = value + amount;

    if (value + amount < -4) {
        addButtons[0].disabled = true;
        addButtons[0].style.background = "#ff0000";
        addButtons[0].style.cursor = "not-allowed";
    } else {
        addButtons[0].disabled = false;
        addButtons[0].style.background = "#2f2f2f";
        addButtons[0].style.cursor = "pointer";
    }
}