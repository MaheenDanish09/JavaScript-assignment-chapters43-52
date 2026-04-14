///////// EVENTS //////////

// QUESTION 1 //
// function showData() {
//   var name = document.getElementById("name").value;
//   var email = document.getElementById("email").value;
//   var password = document.getElementById("password").value;
//   document.getElementById("output").innerHTML =
//     "Name: " +
//     name +
//     "<br>" +
//     "Email: " +
//     email +
//     "<br>" +
//     "Password: " +
//     password;
// }

// QUESTION 2 //
// function toggleText() {
//   var moreText = document.getElementById("moreText");
//   var btn = document.getElementById("btn");

//   if (moreText.style.display === "none") {
//     moreText.style.display = "inline";
//     btn.innerHTML = "Read Less";
//   } else {
//     moreText.style.display = "none";
//     btn.innerHTML = "Read More";
//   }
// }

// QUESTION 3 //
// var selectedRow = null;

// function addStudent() {
//   var name = document.getElementById("name").value;
//   var email = document.getElementById("email").value;
//   var course = document.getElementById("course").value;

//   var table = document.getElementById("studentTable");

//   var row = table.insertRow(-1);

//   row.insertCell(0).innerHTML = name;
//   row.insertCell(1).innerHTML = email;
//   row.insertCell(2).innerHTML = course;
//   row.insertCell(3).innerHTML =
//     '<button onclick="editRow(this)">Edit</button> ' +
//     '<button onclick="deleteRow(this)">Delete</button>';
// }

// function deleteRow(btn) {
//   var row = btn.parentNode.parentNode;
//   row.parentNode.removeChild(row);
// }

// function editRow(btn) {
//   selectedRow = btn.parentNode.parentNode;

//   document.getElementById("editForm").style.display = "block";

//   document.getElementById("editName").value = selectedRow.cells[0].innerHTML;
//   document.getElementById("editEmail").value = selectedRow.cells[1].innerHTML;
//   document.getElementById("editCourse").value = selectedRow.cells[2].innerHTML;
// }

// function updateStudent() {
//   selectedRow.cells[0].innerHTML = document.getElementById("editName").value;
//   selectedRow.cells[1].innerHTML = document.getElementById("editEmail").value;
//   selectedRow.cells[2].innerHTML = document.getElementById("editCourse").value;

//   document.getElementById("editForm").style.display = "none";
// }