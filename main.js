let calculateBtn = document.getElementById("calculate");

let currentGPA = document.getElementById("currentGPA");
let currentHours = document.getElementById("currentHours");
let expectedGPA = document.getElementById("expectedGPA");
let semesterHours = document.getElementById("semesterHours");
let resultform = document.getElementById("resultform");
let sentense = document.getElementById("sentense");

let again = document.getElementById("again");
let exl = document.getElementById("exl");
let good = document.getElementById("good");
let bad = document.getElementById("bad");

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
    sentense.innerText = "معدل ضعيف ⚠️";
    sentense.style.color = "red";
  } else if (newCGPA < 3) {
    sentense.innerText = "معدل متوسط 😐";
    sentense.style.color = "orange";
    bad.play();
  } else if (newCGPA < 3.5) {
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
  };
};
