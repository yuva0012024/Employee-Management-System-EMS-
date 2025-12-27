var details = document.getElementById("details");
var empid = document.getElementById("empid");
var empname = document.getElementById("empname");
var dpt = document.getElementById("dpt");
var add = document.getElementById("btn-add");

add.addEventListener("click", addEmployee);

function addEmployee() {
  let id = empid.value;
  let name = empname.value;
  let dp = dpt.value;
  let genderInput = document.querySelector('input[name="gender"]:checked');

  if (!id || !name || !dp || !genderInput) {
    alert("Fill all the details");
    return;
  }

  let gen = genderInput.value;

  let row = `
    <tr>
      <td>${id}</td>
      <td>${name}</td>
      <td>${dp}</td>
      <td>${gen}</td>
    </tr>
  `;

  details.innerHTML += row;

  empid.value = "";
  empname.value = "";
  dpt.value = "";
  genderInput.checked = false;
}
