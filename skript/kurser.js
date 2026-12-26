const courseList = document.querySelector("#course-list");
const searchInput = document.querySelector("#course-search");
const emptyState = document.querySelector("#empty-state");
let activeFilter = "Alla";

function createCourseCard(course) {
  return `
    <article class="course-card">
      <a class="course-art theme-${course.theme || "blue"}" href="kursdetaljer.html?id=${course.id}" aria-label="Läs mer om ${course.title}">
        <span class="course-art-kicker">${course.courseNumber}</span>
        <span class="course-art-mark">${course.title.split(" ").slice(0, 2).map(word => word[0]).join("")}</span>
        <span class="course-art-caption">WESTCOAST / LEARNING</span>
        <span class="art-arrow">↗</span>
      </a>
      <div class="course-card-content">
        <div class="course-meta"><span>${course.type}</span><span>${course.months} ${course.months === 1 ? "månad" : "månader"}</span></div>
        <h3><a href="kursdetaljer.html?id=${course.id}">${course.title}</a></h3>
        <p class="course-card-description">${course.description}</p>
        <div class="course-card-bottom"><span class="course-price">${formatPrice(course.price)}</span><a class="text-link" href="kursdetaljer.html?id=${course.id}">Läs mer <span>→</span></a></div>
      </div>
    </article>`;
}

function renderCourses() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredCourses = courses.filter(course => {
    const matchesSearch = `${course.title} ${course.courseNumber} ${course.description}`.toLowerCase().includes(searchTerm);
    const matchesFilter = activeFilter === "Alla" || course.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  courseList.innerHTML = filteredCourses.map(createCourseCard).join("");
  emptyState.classList.toggle("hidden", filteredCourses.length > 0);
}

searchInput.addEventListener("input", renderCourses);
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("active", item === button));
    renderCourses();
  });
});

renderCourses();
