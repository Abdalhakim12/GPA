let calculateBtn = document.getElementById("calculate");

let currentGPA = document.getElementById("currentGPA");
let currentHours = document.getElementById("currentHours");
let expectedGPA = document.getElementById("expectedGPA");
let semesterHours = document.getElementById("semesterHours");
let resultform = document.getElementById("resultform");
let sentense = document.getElementById("sentense");
let clear = document.getElementById("clear");
let again = document.getElementById("again");
let exl = document.getElementById("exl");
let good = document.getElementById("good");
let bad = document.getElementById("bad");

/storage/;

if (localStorage.length > 0) {
  currentGPA.value = localStorage.getItem("currentGPA");
}

currentGPA.onkeyup = function () {
  localStorage.setItem("currentGPA", currentGPA.value);
};

if (localStorage.length > 0) {
  currentHours.value = localStorage.getItem("currentHours");
}

currentHours.onkeyup = function () {
  localStorage.setItem("currentHours", currentHours.value);
};

if (localStorage.length > 0) {
  expectedGPA.value = localStorage.getItem("expectedGPA");
}

expectedGPA.onkeyup = function () {
  localStorage.setItem("expectedGPA", expectedGPA.value);
};

if (localStorage.length > 0) {
  semesterHours.value = localStorage.getItem("semesterHours");
}

semesterHours.onkeyup = function () {
  localStorage.setItem("semesterHours", semesterHours.value);
};

clear.onclick = function () {
  currentGPA.value = "";
  currentHours.value = "";
  expectedGPA.value = "";
  semesterHours.value = "";
};

calculateBtn.onclick = function () {
  let cgpa = parseFloat(currentGPA.value);
  let chours = parseFloat(currentHours.value);
  let egpa = parseFloat(expectedGPA.value);
  let shours = parseFloat(semesterHours.value);

  let totalPoints = cgpa * chours + egpa * shours;
  let totalHours = chours + shours;
  let newCGPA = totalPoints / totalHours;

  document.getElementById("new-GPa").innerText =
    newCGPA.toFixed(2) + " : الجديد هيكون GPA ";

  resultform.style.display = "block";

  if (newCGPA > 0 && newCGPA < 2) {
    sentense.innerText = "معدل ضعيف  ⚠️";
    sentense.style.color = "red";
    fuck.play();
  } else if (newCGPA < 3) {
    sentense.innerText = "معدل متوسط 😐";
    sentense.style.color = "orange";
    bad.play();
  } else if (newCGPA <= 3.5) {
    sentense.innerText = "معدل جيد 🙂";
    sentense.style.color = "blue";
    good.play();
  } else if (newCGPA > 3.5 && newCGPA < 4) {
    sentense.innerText = "معدل ممتاز 🔥💀";
    sentense.style.color = "green";
    exl.play();
  } else if (newCGPA > 4) {
    sentense.innerText = "ادخل بياناتك صحيحة";
    document.getElementById("new-GPa").innerText = "بيناتك غلط";
  } else if (newCGPA < 0) {
    sentense.innerText = "ادخل بياناتك صحيحة";
    document.getElementById("new-GPa").innerText = "بيناتك غلط";
  }

  again.onclick = function () {
    resultform.style.display = "none";
    currentGPA.value = "";
    currentHours.value = "";
    expectedGPA.value = "";
    semesterHours.value = "";
    good.pause();
    exl.pause();
    bad.pause();
    fuck.pause();
  };
};
