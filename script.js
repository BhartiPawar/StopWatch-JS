const countDownElem = document.getElementById("countDown");
const resetValueElem = document.querySelector(".resetValue");
let startCount = 0;
let setIntervalId;

document.querySelector(".start_btn").addEventListener("click", () => {
    clearInterval(setIntervalId);
    setIntervalId = setInterval(() => {
    countDownElem.innerText = startCount++;
  }, 1000);
});

document.querySelector(".stop_btn").addEventListener("click", () => {
    clearInterval(setIntervalId);
});

document.querySelector(".reset_btn").addEventListener("click", () => {
    startCount = 0;
    countDownElem.innerText = startCount;
    clearInterval(setIntervalId);
});


document.querySelector(".time_btn").addEventListener("click", () => {
    const newpara = document.createElement("p");
    newpara.innerText = `The stop time is ${startCount -1}`;
    resetValueElem.append(newpara);
});

document.querySelector(".clear_btn").addEventListener("click", () => {
    resetValueElem.innerText = "";
});
