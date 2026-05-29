const btn_12 = document.getElementById("btn-12");
const btn_24 = document.getElementById("btn-24");
const time = document.getElementById("time");
const ampm = document.getElementById("ampm");
const date = document.getElementById("date");
const day = document.getElementById("day")

let hour12 = true;

function pad(n) {
    return String(n).padStart(2, "0")
}

const clock = () => {
    const now = new Date();

    let hr = now.getHours();
    let mins = now.getMinutes();
    let secs = now.getSeconds();

    let AmPm = ""

    if(hour12) {
        AmPm = hr >= 12 ? "PM" : "AM";
        hr = hr % 12 || 12;
    }

    time.textContent = `${pad(hr)} : ${pad(mins)} : ${pad(secs)}`;
    ampm.textContent = AmPm ;
    ampm.style.display = hour12 ? "block" : "none";

    let nowDate = now.toLocaleDateString("en-US", {
        day : "numeric",
        month : "long",
        year : "numeric"
    })

    let nowDay = now.toLocaleDateString("en-US", {
        weekday : "long"
    })

    date.textContent = nowDate;
    day.textContent = nowDay;
}

btn_12.addEventListener("click", ()=>{
    hour12 = true;
    btn_12.classList.add("activeToggle");
    btn_24.classList.remove("activeToggle");
});

btn_24.addEventListener("click", ()=>{
    hour12 = false;
    btn_24.classList.add("activeToggle");
    btn_12.classList.remove("activeToggle");
});

setInterval(clock, 1000)