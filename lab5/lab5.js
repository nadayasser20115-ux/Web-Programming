const positions = ["top", "left", "right", "bottom"];

const inputs = {
    top: document.getElementById("topInput"),
    left: document.getElementById("leftInput"),
    right: document.getElementById("rightInput"),
    bottom: document.getElementById("bottomInput")
};

const letters = {
    top: "",
    left: "",
    right: "",
    bottom: ""
};

// Display letters
function showLetters() {
    positions.forEach(position => {
        document.getElementById(position).textContent =
            letters[position];
    });
}

// Swap letters
function swap(first, second) {
    let temp = letters[first];

    letters[first] = letters[second];
    letters[second] = temp;

    showLetters();
}

// Restart
document.getElementById("restart").onclick = function () {

    positions.forEach(position => {
        letters[position] = "";
        inputs[position].value = "";
        inputs[position].disabled = false;
    });

    showLetters();

    document.getElementById("update").disabled = false;

    document.getElementById("arrow1").disabled = true;
    document.getElementById("arrow2").disabled = true;
    document.getElementById("arrow3").disabled = true;
};

// Update
document.getElementById("update").onclick = function () {

    positions.forEach(position => {
        letters[position] = inputs[position].value.toUpperCase();
        inputs[position].disabled = true;
    });

    showLetters();

    document.getElementById("update").disabled = true;

    document.getElementById("arrow1").disabled = false;
    document.getElementById("arrow2").disabled = false;
    document.getElementById("arrow3").disabled = false;
};

// First arrow: Top and Left
document.getElementById("arrow1").onclick = function () {
    swap("top", "left");
};

// Second arrow: Left and Right
document.getElementById("arrow2").onclick = function () {
    swap("left", "right");
};

// Third arrow: Right and Bottom
document.getElementById("arrow3").onclick = function () {
    swap("right", "bottom");
};