// Save input values into localStorage
function saveToLocalStorage(id) {
  let value = document.getElementById(id).value.trim();
  if (value) {
    let saved = JSON.parse(localStorage.getItem(id)) || [];
    if (!saved.includes(value)) {
      saved.push(value);
      localStorage.setItem(id, JSON.stringify(saved));
    }
  }
}

// Load previous values into datalist
function loadFromLocalStorage(id, datalistId) {
  let saved = JSON.parse(localStorage.getItem(id)) || [];
  let datalist = document.getElementById(datalistId);
  datalist.innerHTML = "";
  saved.forEach(val => {
    let option = document.createElement("option");
    option.value = val;
    datalist.appendChild(option);
  });
}

// Setup datalists on page load
window.onload = function () {
  loadFromLocalStorage("nameField", "nameOptions");
  loadFromLocalStorage("jobFiled", "jobOptions");
  loadFromLocalStorage("gmailFiled", "gmailOptions");
  loadFromLocalStorage("contactField", "contactOptions");
};

// Add new fields
function addNewLanField() {
  let newNode = document.createElement("input");
  newNode.classList.add("form-control", "laField", "mt-2");
  newNode.setAttribute("placeholder", "Enter here");
  document.getElementById("la").insertBefore(newNode, document.getElementById("laAddButton"));
}

function addNewEdField() {
  let newNode = document.createElement("textarea");
  newNode.classList.add("form-control", "edField", "mt-2");
  newNode.setAttribute("rows", 3);
  newNode.setAttribute("placeholder", "Enter here");
  document.getElementById("ed").insertBefore(newNode, document.getElementById("aqAddButton"));
}

function addNewWEField() {
  let newNode = document.createElement("textarea");
  newNode.classList.add("form-control", "weField", "mt-2");
  newNode.setAttribute("rows", 3);
  newNode.setAttribute("placeholder", "Enter Experience");
  document.getElementById("we").insertBefore(newNode, document.getElementById("weAddButton"));
}

function addNewAQField() {
  let newNode = document.createElement("input");
  newNode.classList.add("form-control", "skField", "mt-2");
  newNode.setAttribute("placeholder", "Enter here");
  document.getElementById("sk").insertBefore(newNode, document.getElementById("skAddButton"));
}

// Generate CV
function generateCV() {
  // Validation
  const requiredFields = [
    { id: "nameField", label: "Name" },
    { id: "jobFiled", label: "Job Title" },
    { id: "gmailFiled", label: "Gmail" }
  ];
  for (let field of requiredFields) {
    let input = document.getElementById(field.id);
    if (!input.value.trim()) {
      alert(field.label + " is required!");
      input.focus();
      return;
    }
  }

  // Save entries
  saveToLocalStorage("nameField");
  saveToLocalStorage("jobFiled");
  saveToLocalStorage("gmailFiled");
  saveToLocalStorage("contactField");

  // Reload datalists
  loadFromLocalStorage("nameField", "nameOptions");
  loadFromLocalStorage("jobFiled", "jobOptions");
  loadFromLocalStorage("gmailFiled", "gmailOptions");
  loadFromLocalStorage("contactField", "contactOptions");

  // Fill template
  document.getElementById("nName").innerHTML = document.getElementById("nameField").value;
  document.getElementById("jJob").innerHTML = document.getElementById("jobFiled").value;
  document.getElementById("cContact").innerHTML = document.getElementById("contactField").value;
  document.getElementById("gGmail").innerHTML = document.getElementById("gmailFiled").value;
  document.getElementById("fFacebook").innerHTML = document.getElementById("fbField").value;
  document.getElementById("lLinkedin").innerHTML = document.getElementById("linkedField").value;

  // Languages
  let languages = document.getElementsByClassName("laField");
  let lanF = "";
  for (let e of languages) if (e.value.trim()) lanF += `<li><span>${e.value}</span></li>`;
  document.getElementById("lan").innerHTML = lanF;

  // Education
  let educationF = document.getElementsByClassName("edField");
  let resEdu = "";
  for (let e of educationF) if (e.value.trim()) resEdu += `<li><p>${e.value}</p></li>`;
  document.getElementById("edu").innerHTML = resEdu;

  // Work Experience
  let wes = document.getElementsByClassName("weField");
  let str = "";
  for (let e of wes) if (e.value.trim()) str += `<li class="squar"><h4>${e.value}</h4></li>`;
  document.getElementById("weT").innerHTML = str;

  // Skills
  let aqs = document.getElementsByClassName("skField");
  let str1 = "";
  for (let e of aqs) if (e.value.trim()) str1 += `<li class="squar"><h4>${e.value}</h4></li>`;
  document.getElementById("skills").innerHTML = str1;

  // Objective
  document.getElementById("objectiveT").innerHTML = document.getElementById("objectiveField").value;

  // Image
  let file = document.getElementById("imgField").files[0];
  if (file) {
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = function () {
      document.getElementById("imgTemplate").src = reader.result;
    };
  }
}

// Print CV
function printCV() {
  document.getElementById("cv-form").style.display = "none";
  document.getElementById("cv-template").style.display = "block";
  document.getElementById("btnN").style.display = "none";
  document.getElementById("cv-template").style.animation = "fadeIn 1s ease forwards";
  window.print();
}
