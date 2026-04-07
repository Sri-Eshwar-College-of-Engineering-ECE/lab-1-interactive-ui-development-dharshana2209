const container = document.getElementById("data-container");

// Real content (Courses)
const courses = [
  {
    title: "Java Programming",
    desc: "Learn basics of Java, OOP concepts, and build applications."
  },
  {
    title: "Web Development",
    desc: "HTML, CSS, JavaScript and building responsive websites."
  },
  {
    title: "Data Structures",
    desc: "Understand arrays, stacks, queues, trees and algorithms."
  },
  {
    title: "Python for Beginners",
    desc: "Start coding with Python and build simple projects."
  },
  {
    title: "Database Management",
    desc: "Learn SQL, MySQL and database design concepts."
  },
  {
    title: "Machine Learning",
    desc: "Introduction to ML concepts and real-world applications."
  }
];

// Render data
courses.forEach(course => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h3>${course.title}</h3>
    <p>${course.desc}</p>
  `;

  container.appendChild(card);
});