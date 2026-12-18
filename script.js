
let totalSteps = Number(localStorage.getItem("steps")) || 0;
let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

function updateDisplay() {
    document.getElementById("steps").innerText = totalSteps;

    let calories = Math.round(totalSteps * 0.04);
    document.getElementById("calories").innerText = calories;

    let progress = Math.min((totalSteps / 10000) * 100, 100);

    document.getElementById("progressBar").style.width = progress + "%";

    document.getElementById("progressText").innerText =
        Math.round(progress) + "% Completed";

    localStorage.setItem("steps", totalSteps);

    displayWorkouts();
}

function addSteps() {
    let input = document.getElementById("stepInput");
    let steps = Number(input.value);

    if (steps > 0 && Number.isInteger(steps)) {
        totalSteps += steps;
        input.value = "";
        updateDisplay();
    } else {
        alert("Please enter valid steps!");
    }
}

function addWorkout() {
    let input = document.getElementById("workout");
    let workout = input.value.trim();

    if (workout !== "") {
        workouts.push(workout);
        localStorage.setItem("workouts", JSON.stringify(workouts));
        input.value = "";
        displayWorkouts();
    } else {
        alert("Please enter workout name!");
    }
}

function displayWorkouts() {
    let list = document.getElementById("workoutList");
    list.innerHTML = "";

    workouts.forEach(function(item) {
        let li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });
}

updateDisplay();
