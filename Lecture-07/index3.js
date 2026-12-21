const post = [
  {
    id: 1,
    title: "Getting Started with REST APIs",
    description:
      "A beginner-friendly guide to understanding HTTP methods, status codes, and JSON payloads.",
  },
  {
    id: 2,
    title: "10 Tips for Clean JavaScript Code",
    description:
      "Learn practical ways to write readable, maintainable, and bug-free JavaScript functions.",
  },
  {
    id: 3,
    title: "Why Dark Mode Matters in UI Design",
    description:
      "Exploring battery savings, eye strain reduction, and contrast best practices for modern apps.",
  },
  {
    id: 4,
    title: "Understanding Async and Await",
    description:
      "How to handle asynchronous operations cleanly without getting stuck in callback hell.",
  },
  {
    id: 5,
    title: "Deploying Your First Web App",
    description:
      "Step-by-step instructions for taking your local project live using modern cloud hosting.",
  },
];

const container = document.querySelector("#container");
const input = document.querySelector("#inp");

function renderPost(list) {
  container.innerHTML = "";

  list.forEach((elem) => {
    const span = document.createElement("span");
    span.textContent = elem.id;

    const h2 = document.createElement("h2");
    h2.textContent = elem.title;

    const par = document.createElement("p");
    par.textContent = elem.description;

    container.append(span, h2, par);
  });
}

renderPost(post);

input.addEventListener("input", () => {
  const searchText = input.value.toLowerCase();
  const filteredPost = post.filter(
    (elem) =>
      elem.description.toLowerCase().includes(searchText) ||
      elem.title.toLowerCase().includes(searchText)
  );
  renderPost(filteredPost);
});