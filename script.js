function generateAndSave() {
  const name = document.getElementById("courseName").value;
  const image = document.getElementById("courseImage").files[0];

  if (!name || !image) {
    alert("Nom du cours et image requis");
    return;
  }

  const summary =
    "Résumé IA :\n" +
    "• Notion clé\n" +
    "(a+b)² = a² + 2ab + b²";

  document.getElementById("result").innerText = summary;

  const reader = new FileReader();
  reader.onload = () => {
    const course = { name, image: reader.result, summary };
    const courses = JSON.parse(localStorage.getItem("courses")) || [];
    courses.push(course);
    localStorage.setItem("courses", JSON.stringify(courses));
  };
  reader.readAsDataURL(image);
}

// afficher bibliothèque
if (document.getElementById("library")) {
  const courses = JSON.parse(localStorage.getItem("courses")) || [];
  const container = document.getElementById("library");

  courses.forEach(c => {
    container.innerHTML += `
      <div class="card">
        <h3>${c.name}</h3>
        <img src="${c.image}">
        <pre>${c.summary}</pre>
      </div>
    `;
  });
}
function clearLibrary() {
  if (confirm("Voulez-vous vraiment supprimer tous les cours ?")) {
    localStorage.removeItem("courses");
    location.reload(); // إعادة تحميل الصفحة
  }
}
