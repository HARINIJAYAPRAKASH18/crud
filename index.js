let editRow = null;

document.getElementById("studentForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;
    let date = document.getElementById("date").value;

    let gender = "";
    document.querySelectorAll("input[name='gender']").forEach(function(r){
        if(r.checked)
            gender = r.value;
    });

    let skills = [];
    document.querySelectorAll("input[type='checkbox']").forEach(function(c){
        if(c.checked)
            skills.push(c.value);
    });

    if(name==""||email==""||age==""){
        alert("Fill all fields");
        return;
    }

    if(editRow==null){

        let table=document.getElementById("studentTable");

        let row=table.insertRow();

        row.insertCell(0).innerHTML=name;
        row.insertCell(1).innerHTML=email;
        row.insertCell(2).innerHTML=age;
        row.insertCell(3).innerHTML=course;
        row.insertCell(4).innerHTML=gender;
        row.insertCell(5).innerHTML=skills.join(", ");
        row.insertCell(6).innerHTML=date;
        row.insertCell(7).innerHTML="Active";

        row.insertCell(8).innerHTML=
        "<button class='edit' onclick='editStudent(this)'>Edit</button> "+
        "<button class='delete' onclick='deleteStudent(this)'>Delete</button>";

    }
    else{

        editRow.cells[0].innerHTML=name;
        editRow.cells[1].innerHTML=email;
        editRow.cells[2].innerHTML=age;
        editRow.cells[3].innerHTML=course;
        editRow.cells[4].innerHTML=gender;
        editRow.cells[5].innerHTML=skills.join(", ");
        editRow.cells[6].innerHTML=date;

        editRow=null;
    }

    document.getElementById("studentForm").reset();

});

function editStudent(btn){

    editRow=btn.parentElement.parentElement;

    document.getElementById("name").value=editRow.cells[0].innerHTML;
    document.getElementById("email").value=editRow.cells[1].innerHTML;
    document.getElementById("age").value=editRow.cells[2].innerHTML;
    document.getElementById("course").value=editRow.cells[3].innerHTML;
    document.getElementById("date").value=editRow.cells[6].innerHTML;

    let gender=editRow.cells[4].innerHTML;

    document.querySelectorAll("input[name='gender']").forEach(function(r){
        r.checked=(r.value==gender);
    });

    let skillList=editRow.cells[5].innerHTML.split(", ");

    document.querySelectorAll("input[type='checkbox']").forEach(function(c){
        c.checked=skillList.includes(c.value);
    });

}

function deleteStudent(btn){

    if(confirm("Delete this student?")){

        btn.parentElement.parentElement.remove();

    }

}