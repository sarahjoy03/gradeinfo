/////////////////////
// COMPUTE AVERAGE + REMARKS
/////////////////////

function computeGrades(){
    let rows = document.querySelectorAll("#gradeTable tbody tr");

    rows.forEach(row => {
        let g1 = Number(row.cells[1].textContent);
        let g2 = Number(row.cells[2].textContent);
        let g3 = Number(row.cells[3].textContent);

        let ave = (g1 + g2 + g3) / 3;

        row.cells[4].textContent = ave.toFixed(2);

        if(ave >= 75){
            row.cells[5].textContent = "Passed";
            row.cells[5].className = "remarks passed";
            row.dataset.result = "passed";
        } else {
            row.cells[5].textContent = "Failed";
            row.cells[5].className = "remarks failed";
            row.dataset.result = "failed";
        }
    });
}

/////////////////////
// SEARCH
/////////////////////

function searchStudent(){
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#gradeTable tbody tr");

    rows.forEach(row=>{
        let name = row.cells[0].textContent.toLowerCase();
        row.style.display = name.includes(input) ? "" : "none";
    });
}

/////////////////////
// FILTER BUTTONS
/////////////////////

function filterStatus(type){
    let rows = document.querySelectorAll("#gradeTable tbody tr");

    rows.forEach(row=>{
        if(type === "present"){
            row.style.display = row.dataset.present === "true" ? "" : "none";
        }
        else if(type === "absent"){
            row.style.display = row.dataset.present === "false" ? "" : "none";
        }
        else{
            row.style.display = row.dataset.result === type ? "" : "none";
        }
    });
}

function showAll(){
    document.querySelectorAll("#gradeTable tbody tr").forEach(row=>{
        row.style.display="";
    });
}

// Run once when page loads
computeGrades();