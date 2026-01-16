let skills = JSON.parse(localStorage.getItem("skills")) || [];
let internships = JSON.parse(localStorage.getItem("internships")) || [];

/* -------- SKILLS -------- */

function addSkill(){
    let name = skillName.value;
    let progress = skillProgress.value;

    if(!name || progress === ""){
        alert("Fill all fields");
        return;
    }

    skills.push({ name, progress });
    localStorage.setItem("skills", JSON.stringify(skills));

    skillName.value = "";
    skillProgress.value = "";

    renderSkills();
}

function renderSkills(){
    let skillsDiv = document.getElementById("skills");
    skillsDiv.innerHTML = "";

    if(skills.length === 0){
        skillsDiv.innerHTML = "<p>No skills added yet 🚀</p>";
        return;
    }

    skills.forEach((s, index) => {
        skillsDiv.innerHTML += `
            <div class="skill">
                <strong>${s.name}</strong>
                <div class="progress">
                    <div style="width:${s.progress}%"></div>
                </div>
                <small>${s.progress}%</small>
                <button onclick="deleteSkill(${index})">Delete</button>
            </div>
        `;
    });
}

function deleteSkill(index){
    skills.splice(index, 1);
    localStorage.setItem("skills", JSON.stringify(skills));
    renderSkills();
}

/* -------- INTERNSHIPS -------- */

function addInternship(){
    let companyInput = document.getElementById("company");
    let status = document.getElementById("status").value;

    if(companyInput.value === ""){
        alert("Enter company name");
        return;
    }

    internships.push({
        company: companyInput.value,
        status: status
    });

    localStorage.setItem("internships", JSON.stringify(internships));
    companyInput.value = "";

    renderInternships();
}

function renderInternships(list = internships){
    let div = document.getElementById("internships");
    div.innerHTML = "";

    if(list.length === 0){
        div.innerHTML = "<p>No applications yet 📄</p>";
        updateStats();
        return;
    }

    list.forEach(i => {
        div.innerHTML += `
            <div class="internship">
                <span>${i.company}</span>
                <span class="status ${i.status}">${i.status}</span>
            </div>
        `;
    });

    updateStats();
}

function filterInternships(status){
    if(status === "All"){
        renderInternships();
    } else {
        let filtered = internships.filter(i => i.status === status);
        renderInternships(filtered);
    }
}

/* -------- INSIGHTS -------- */

function updateStats(){
    let selected = internships.filter(i => i.status === "Selected").length;
    let interview = internships.filter(i => i.status === "Interview").length;

    document.getElementById("stats").innerText =
        `🎯 Selected: ${selected} | 🧠 Interviews: ${interview} | 📄 Total Applications: ${internships.length}`;
}

/* -------- INIT -------- */

renderSkills();
renderInternships();
