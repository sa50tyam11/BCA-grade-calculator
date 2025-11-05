const semesterSelect = document.getElementById('semesterSelect');
const subjectsContainer = document.getElementById('subjectsContainer');
const calculateBtn = document.getElementById('calculateBtn');
const resultCard = document.getElementById('resultCard');

// Semester-wise subjects & internal/external max marks
const semesterSubjects = [
  {name: "1st Semester", subjects: ["Mathematical Foundation","Computer Fundamentals","Business Communication & Information System","C Programming","Lab on DOS & Windows","Lab on C"], internal:20, external:80},
  {name: "2nd Semester", subjects: ["Discrete Mathematics","Computer Architecture","Data Structure through C","System Analysis and Design","Lab on MS-Office","Lab on Data Structure through C"], internal:20, external:80},
  {name: "3rd Semester", subjects: ["Fundamentals of Management & Business Accounting","Database Management System","Object Oriented Programming using C++","Numerical Methodology","Lab on DBMS (SQL/MS-ACCESS)","Lab on C++"], internal:20, external:80},
  {name: "4th Semester", subjects: ["Java Programming","Computer Graphics & Multimedia","Operating System & Linux","Software Engineering Principles","Lab on Java Programming","Lab on Computer Graphics & Linux"], internal:20, external:80},
  {name: "5th Semester", subjects: ["Relational Database Management System","Artificial Intelligence through Python Programming","Web Technology (HTML, JavaScript, CSS)","Computer Network, Security and Cyber Law","Lab on Oracle","Lab on Python Programming & Web Technology"], internal:20, external:80},
  {name: "6th Semester", subjects: ["Project Report","Seminar Presentation","Viva – Voce"], internal:[100,50,50], external:[0,0,0]} // internal only for 6th sem
];

// Function to load subjects for selected semester
function loadSemesterSubjects(index){
  subjectsContainer.innerHTML = '';
  const sem = semesterSubjects[index];
  
  sem.subjects.forEach((sub, idx) => {
    const div = document.createElement('div');
    div.classList.add('subject');
    
    let internalMax = Array.isArray(sem.internal) ? sem.internal[idx] : sem.internal;
    let externalMax = Array.isArray(sem.external) ? sem.external[idx] : sem.external;

    div.innerHTML = `
      <label>${sub}:</label>
      <input type="number" placeholder="Internal 0-${internalMax}" class="internal" required>
      <input type="number" placeholder="External 0-${externalMax}" class="external" required>
    `;
    subjectsContainer.appendChild(div);
  });

  resultCard.classList.add('hidden'); // hide previous result
}

// Initial load
loadSemesterSubjects(0);

// Change semester
semesterSelect.addEventListener('change', e => {
  loadSemesterSubjects(parseInt(e.target.value));
});

// Calculate result
calculateBtn.addEventListener('click', () => {
  const index = parseInt(semesterSelect.value);
  const sem = semesterSubjects[index];
  const subjectDivs = subjectsContainer.querySelectorAll('.subject');

  let semTotal = 0;
  let semMaxTotal = 0;

  for(let idx=0; idx<subjectDivs.length; idx++){
    const div = subjectDivs[idx];
    const internalInput = div.querySelector('.internal');
    const externalInput = div.querySelector('.external');

    let internalMax = Array.isArray(sem.internal) ? sem.internal[idx] : sem.internal;
    let externalMax = Array.isArray(sem.external) ? sem.external[idx] : sem.external;

    const internalMarks = parseFloat(internalInput.value);
    const externalMarks = parseFloat(externalInput.value);

    if(isNaN(internalMarks) || internalMarks < 0 || internalMarks > internalMax){
      alert(`Enter valid internal marks (0-${internalMax}) for ${sem.subjects[idx]}`);
      return;
    }
    if(isNaN(externalMarks) || externalMarks < 0 || externalMarks > externalMax){
      alert(`Enter valid external marks (0-${externalMax}) for ${sem.subjects[idx]}`);
      return;
    }

    semTotal += (internalMarks + externalMarks);
    semMaxTotal += (internalMax + externalMax);
  }

  const percentage = (semTotal / semMaxTotal) * 100;

  // Calculate Grade
  let grade = '';
  if(percentage>=90){ grade='A+'; }
  else if(percentage>=80){ grade='A'; }
  else if(percentage>=70){ grade='B'; }
  else if(percentage>=60){ grade='C'; }
  else if(percentage>=50){ grade='D'; }
  else { grade='F'; }

  // Convert percentage to CGPA (10-point scale)
  const cgpa = (percentage / 9.5).toFixed(2);

  resultCard.innerHTML = `
    <h2>${sem.name} Result</h2>
    <p>Total Marks: ${semTotal}/${semMaxTotal}</p>
    <p>Percentage: ${percentage.toFixed(2)}%</p>
    <p>Grade: ${grade}</p>
    <p>CGPA: ${cgpa}/10</p>
  `;
  resultCard.classList.remove('hidden');
});
