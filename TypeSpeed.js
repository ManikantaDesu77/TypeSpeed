let time = 120;
let timer = null;
let isRunning = false;

function strtTest() {
    if (isRunning) return;

    isRunning = true;
    time = 120;

    document.getElementById("timer").innerText = "2:00";
    document.getElementById("input").value = "";
    document.getElementById("input").disabled = false;
    document.getElementById("input").focus();

    document.getElementById("words").innerText = "0";
    document.getElementById("wpm").innerText = "0";
    document.getElementById("status").innerText = "---";

    timer = setInterval(() => {
        time--;

        let min = Math.floor(time / 60);
        let sec = time % 60;
        if (sec < 10) sec = "0" + sec;

        document.getElementById("timer").innerText = min + ":" + sec;

        if (time <= 0) {
            stopTest();
            showResult();
        }
    }, 1000);
}

function stopTest() {
    if (!isRunning) return;

    clearInterval(timer);
    isRunning = false;
    document.getElementById("input").disabled = true;
}

function result() {
    showResult();
}

function showResult() {
    let text = document.getElementById("input").value.trim();
    let words = text === "" ? 0 : text.split(/\s+/).length;
    let wpm = Math.round(words / 2);

    document.getElementById("words").innerText = words;
    document.getElementById("wpm").innerText = wpm;

    let statusText = "";
    if (wpm >= 20) {
        statusText = "PASS";
        document.getElementById("status").style.color = "green";
    } else {
        statusText = "FAIL";
        document.getElementById("status").style.color = "red";
    }

    document.getElementById("status").innerText = statusText;
}
