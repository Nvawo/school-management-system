document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('student-form');
  const studentList = document.getElementById('student-list');
  const totalCount = document.getElementById('total-count');

  let students = JSON.parse(localStorage.getItem('bootcamp_students')) || [];

  function renderStudents() {
    studentList.innerHTML = '';

    students.forEach((student, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.grade}</td>
        <td>${student.track}</td>
        <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
      `;
      studentList.appendChild(tr);
    });

    totalCount.textContent = students.length;
    localStorage.setItem('bootcamp_students', JSON.stringify(students));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fullname').value.trim();
    const grade = document.getElementById('grade').value;
    const track = document.getElementById('track').value;

    if (name && grade && track) {
      students.push({ name, grade, track });
      renderStudents();
      form.reset();
    }
  });

  window.deleteStudent = function (index) {
    students.splice(index, 1);
    renderStudents();
  };

  renderStudents();
});