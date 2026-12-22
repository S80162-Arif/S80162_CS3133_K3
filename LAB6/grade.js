// Error 1 (grade.html, Line 10): onsubmit="checkMark()" did not return false or prevent default form submission, so the result disappeared immediately.
// Error 2 (grade.html, Line 18): <script src="grades.js"></script> pointed to the wrong filename; should be "grade.js".
// Error 3 (grade.html, Line 19): onclick="showtable()" had wrong casing; function is named showTable().
// Error 4 (grade.js, Line 2): Missing '=' operator in `let name = document.forms["gradeForm"]["name"].value;`.
// Error 5 (grade.js, Line 3): Missing '=' operator and syntax typo `["mark")` instead of `["mark"]`.
// Error 6 (grade.js, Line 4): Assignment `=` instead of comparison `===` in `if (name === "")`.
// Error 7 (grade.js, Line 8): Misspelled `isNan(mark)`; should be `isNaN(mark)`.
// Error 8 (grade.js, Line 12): Missing '=' operator in `mark = Number(mark);`.
// Error 9 (grade.js, Line 13): `mark < 0 && mark > 100` can never be true; should be `mark < 0 || mark > 100`.
// Error 10 (grade.js, Line 23): Missing closing parenthesis `)` in `else if (mark >= 50)`.
// Error 11 (grade.js, Line 26): Missing '=' operator in `grade = "F";`.
// Error 12 (grade.js, Line 29): `getElementByID` has wrong casing; should be `getElementById`.
// Error 13 (grade.js, Line 29-30): Missing '=' and broken string concatenation for `result.innerHTML`.
// Error 14 (grade.js, Line 30): Misspelled `style.colour`; should be `style.color`.
// Error 15 (grade.js, Line 38): Loop started at `i = 1` instead of `i = 0`, skipping grade "A".
// Error 16 (grade.js, Line 42): Misspelled `innerHtml`; should be `innerHTML`.

function checkMark(event) {
  if (event) {
    event.preventDefault();
  }

  const name = document.forms["gradeForm"]["name"].value.trim();
  const rawMark = document.forms["gradeForm"]["mark"].value.trim();

  // Validate name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extension: check for empty mark
  if (rawMark === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Validate numeric mark
  if (isNaN(rawMark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = Number(rawMark);

  // Validate range 0-100
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Update result text and color by grade
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;

  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  // Extension: show date and time checked
  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  return false;
}

// Extension: generate a random whole number from 0 to 100
function randomMark() {
  const randomValue = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomValue;
}

// Display all four grades (A, B, C, F) in a table
function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><tr><th>Grade</th><th>Mark Range</th></tr>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";

  document.getElementById("tableContainer").innerHTML = tableHTML;
}