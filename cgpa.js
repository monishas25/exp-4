var subname = {
  "m1": "Mathematics-I",
  "m2": "Mathematics-II",
  "te": "Technical English",
  "bce": "Basic Civil Engineering",
  "bme": "Basic Mechanical Engineering",
  "ec": "Engineering Chemistry",
  "psc": "Problem Solving using C",
  "beee": "Basic Electrical Engineering",
  "beee lab": "Basic Electrical and Electronics Engineering Laboratory",
  "ep": "Engineering Physics",
  "ep lab": "Engineering Physics Laboratory",
  "dt": "Design Thinking",
  "ec lab": "Engineering Chemistry Laboratory",
  "eg": "Engineering Graphics",
  "cm": "Concrete Mathematics",
  "evs": "Environment Science",
  "os": "Operating Systems",
  "cn": "Computer Networks",
  "java": "Java Programming",
  "dbms": "Database Management Systems",
  "os lab": "Operating Systems Lab",
  "cn lab": "Computer Networks Lab",
  "java lab": "Java Programming Lab",
  "dbms lab": "DataBase Management Lab",
  "ds": "Data Structures",
  "ds lab": "Data Structures Lab",
  "toc": "Theory of Computation",
  "wt": "Web Technology",
  "cd": "Compiler Design",
  "dwdm": "Data Warehouse and Data Mining",
  "coa": "Computer Organisation and Architecture",
  "pp": "Python Programming",
  "pp lab": "Python Programming lab",
  "uiux": "UI And UX Design",
  "bdat": "BigData and Architecture Tools",
  "cyber": "Cyber Security",
  "iot": "Internet of Things",
  "ccc": "Cloud Computing Concepts",
  "dv": "Data Visualization",
  "dfm": "Digital Forensics Methods",
  "bt": "BlockChain Technology",
  "cf": "Cyber Forensics",
  "ai": "Artificial Intelligence",
  "wcn": "Wireless Communication Networks",
  "energy": "Energy management"
};

var k, gotsum = 0, totsum = 0, cgpa = 0;
var names = [], credit = [], grade = [], tot = [], num = [], subtot = [], fname = [];

function func() {
  k = parseInt(document.getElementById("subcount").value);
  
  var listDiv = document.getElementById("list");
  listDiv.innerHTML = '';  // Clear previous inputs if any

  // Create the Subject Codes button again
  var subCodeBtn = document.createElement("button");
  subCodeBtn.className = "sub9";
  subCodeBtn.style.flexBasis = "70%";
  subCodeBtn.style.margin = "auto";
  subCodeBtn.textContent = "Subject Codes";
  listDiv.appendChild(subCodeBtn);

  // Create codes div
  var codesDiv = document.createElement("div");
  codesDiv.className = "codes hide";
  codesDiv.id = "codes";
  listDiv.appendChild(codesDiv);

  var closeBtn = document.createElement("button");
  closeBtn.className = "close";
  closeBtn.style.width = "70%";
  closeBtn.style.margin = "auto";
  closeBtn.textContent = "Close";
  codesDiv.appendChild(closeBtn);

  var subTable = document.createElement("table");
  subTable.className = "subtable";
  subTable.id = "subtable";
  codesDiv.appendChild(subTable);

  // Add subject code rows
  for (var sub in subname) {
    var row = document.createElement("tr");

    var c1 = document.createElement("td");
    c1.textContent = sub.toUpperCase();
    row.appendChild(c1);

    var c2 = document.createElement("td");
    c2.textContent = subname[sub];
    row.appendChild(c2);

    subTable.appendChild(row);
  }

  // Create inputs for subjects
  for (var i = 0; i < k; i++) {
    var x = document.createElement("input");
    var y = document.createElement("input");
    var z = document.createElement("input");

    x.type = "text";
    y.type = "text";
    z.type = "text";

    x.id = "subject" + i;
    y.id = "credit" + i;
    z.id = "grade" + i;

    x.placeholder = "Enter Subject " + (i + 1) + " Name";
    y.placeholder = "Enter Subject " + (i + 1) + " Credits";
    z.placeholder = "Enter Subject " + (i + 1) + " Grade";

    listDiv.appendChild(x);
    listDiv.appendChild(y);
    listDiv.appendChild(z);
  }

  // Calculate button container
  var pp = document.createElement("div");
  pp.id = "but";
  pp.className = "but";
  listDiv.appendChild(pp);

  var oo = document.createElement("button");
  oo.value = "calculate";
  oo.id = "sub12";
  oo.className = "sub12";
  oo.textContent = "Calculate";
  oo.setAttribute("onclick", "calc()");
  pp.appendChild(oo);

  // Add event listeners for showing/hiding codes div
  subCodeBtn.onclick = function() {
    codesDiv.classList.remove("hide");
  };
  closeBtn.onclick = function() {
    codesDiv.classList.add("hide");
  };
}

function calc() {
  gotsum = 0;
  totsum = 0;
  names = [];
  credit = [];
  grade = [];
  num = [];
  subtot = [];
  fname = [];

  for (var i = 0; i < k; i++) {
    names[i] = (document.getElementById("subject" + i).value).toLowerCase();
    credit[i] = document.getElementById("credit" + i).value;
    grade[i] = document.getElementById("grade" + i).value;

    // Convert grade to numeric value
    var gradeUpper = grade[i].toUpperCase();
    if (gradeUpper === 'O') {
      num[i] = 10;
    } else if (gradeUpper === 'A+') {
      num[i] = 9;
    } else if (gradeUpper === 'A') {
      num[i] = 8;
    } else if (gradeUpper === 'B+') {
      num[i] = 7;
    } else if (gradeUpper === 'B') {
      num[i] = 6;
    } else if (gradeUpper === 'C') {
      num[i] = 5;
    } else {
      num[i] = 0;
    }

    subtot[i] = parseInt(credit[i]) * num[i];
    tot[i] = 10 * parseInt(credit[i]);
  }

  for (var i = 0; i < k; i++) {
    gotsum += subtot[i];
    totsum += tot[i];
  }

  cgpa = (gotsum * 10 / totsum).toFixed(2);

  var oo = document.getElementById("sub12");
  oo.textContent = "Your CGPA is " + cgpa;

  for (var itr = 0; itr < k; itr++) {
    fname[itr] = subname[names[itr]] || names[itr].toUpperCase();
  }

  var rtable = document.getElementById("rtable");

  // Remove all rows except first two (caption and header)
  while (rtable.rows.length > 2) {
    rtable.deleteRow(2);
  }

  for (var itr1 = 0; itr1 < k; itr1++) {
    var row = document.createElement("tr");

    var c1 = document.createElement("td");
    c1.textContent = fname[itr1];
    row.appendChild(c1);

    var c2 = document.createElement("td");
    c2.textContent = credit[itr1];
    row.appendChild(c2);

    var c3 = document.createElement("td");
    c3.textContent = grade[itr1].toUpperCase();
    row.appendChild(c3);

    rtable.appendChild(row);
  }

  var foot = document.createElement("td");
  foot.setAttribute("colspan", "3");
  foot.setAttribute("class", "cap");
  foot.setAttribute("id", "cap");
  foot.textContent = "Your CGPA Is " + cgpa;
  var footerRow = document.createElement("tr");
  footerRow.appendChild(foot);
  rtable.appendChild(footerRow);

  document.getElementById("list").classList.add("hide");
  document.getElementById("result").classList.remove("hide");
}

$(document).ready(function () {
  $("#sub").click(function () {
    $(".main").addClass("hide");
    $(".list").removeClass("hide");
  });
});
