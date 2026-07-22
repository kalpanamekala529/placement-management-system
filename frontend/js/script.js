const API_URL = "http://localhost:3000/students";

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const studentId = document.getElementById("studentId");

// Load students when page opens
window.onload = loadStudents;

// ---------------- GET ----------------
function loadStudents() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
	document.getElementById("totalStudents").innerText = data.length;

let cse=0;
let ece=0;
let eee=0;
let mech=0;
let civil=0;

data.forEach(student=>{

    const dept=(student.department || "").toUpperCase();

    if(dept==="CSE"){
        cse++;
    }

    else if(dept==="ECE"){
        ece++;
    }

    else if(dept==="EEE"){
        eee++;
    }

    else if(dept==="MECH"){
        mech++;
    }

    else if(dept==="CIVIL"){
        civil++;
    }

});

document.getElementById("cseStudents").innerText = cse;
document.getElementById("eceStudents").innerText = ece;
document.getElementById("mechStudents").innerText = mech;
document.getElementById("eeeStudents").innerText = eee;
document.getElementById("civilStudents").innerText = civil;
            table.innerHTML = "";

            data.forEach(student => {

                table.innerHTML += `
                    <tr>
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.department}</td>
                        <td>${student.cgpa}</td>
                        <td>${student.phone}</td>

                        <td>
                            <button class="edit-btn"
onclick="editStudent(
${student.id},
'${student.name}',
'${student.email}',
'${student.department}',
'${student.cgpa}',
'${student.phone}'
)">
Edit
</button>

<button class="delete-btn"
onclick="deleteStudent(${student.id})">
Delete
</button>
                        </td>
                    </tr>
                `;
            });

        });
}

// ---------------- POST / PUT ----------------

form.addEventListener("submit", function(e){

    e.preventDefault();

    const student = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        department: document.getElementById("department").value,

        cgpa: document.getElementById("cgpa").value,

        phone: document.getElementById("phone").value
    };
    // ---------- Form Validation ----------

// Name
const namePattern = /^[A-Za-z ]+$/;

if (!namePattern.test(student.name.trim())) {
    alert("Name should contain only letters.");
    return;
}

// Email
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(student.email)) {
    alert("Please enter a valid email address.");
    return;
}

// Department
if (student.department.trim() === "") {
    alert("Please enter the department.");
    return;
}

// CGPA
if (student.cgpa < 0 || student.cgpa > 10) {
    alert("CGPA must be between 0 and 10.");
    return;
}

// Phone
const phonePattern = /^[0-9]{10}$/;

if (!phonePattern.test(student.phone)) {
    alert("Phone number must contain exactly 10 digits.");
    return;
}

    if(studentId.value==""){

        fetch(API_URL,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(student)
        })

        .then(res=>res.json())
        .then(()=>{
    form.reset();
    loadStudents();
    showMessage("✅ Student Added Successfully", "green");
});
    }

    else{

        fetch(API_URL+"/"+studentId.value,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(student)

        })

        .then(res=>res.json())

        .then(()=>{
    form.reset();
    studentId.value="";
    loadStudents();
    showMessage("✏️ Student Updated Successfully", "#3498db");
});

    }

});

// ---------------- EDIT ----------------

function editStudent(id,name,email,department,cgpa,phone){

    studentId.value=id;

    document.getElementById("name").value=name;

    document.getElementById("email").value=email;

    document.getElementById("department").value=department;

    document.getElementById("cgpa").value=cgpa;

    document.getElementById("phone").value=phone;

}

// ---------------- DELETE ----------------

function deleteStudent(id){

    if(confirm("Delete this student?")){

        fetch(API_URL+"/"+id,{

            method:"DELETE"

        })

        .then(res=>res.json())

        .then(()=>{
    loadStudents();
    showMessage("🗑️ Student Deleted Successfully", "red");
});

    }
}
function showMessage(msg,color){

    const message=document.getElementById("message");

    message.style.display="block";

    message.style.background=color;

    message.innerHTML=msg;

    setTimeout(()=>{

        message.style.display="none";

    },3000);

}

