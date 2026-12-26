const detailContainer = document.querySelector("#course-detail");
const courseId = new URLSearchParams(window.location.search).get("id");
const course = getCourseById(courseId);

if (!course) {
  detailContainer.innerHTML = `<div class="not-found"><p class="eyebrow">KURSEN HITTADES INTE</p><h1>Hoppsan!</h1><p>Vi kunde inte hitta utbildningen. Den kan ha tagits bort.</p><a class="button button-primary" href="index.html">Till kursutbudet</a></div>`;
} else {
  document.title = `${course.title} – Westcoast Education`;
  detailContainer.innerHTML = `
    <section class="detail-hero">
      <div class="detail-copy"><p class="eyebrow">UTBILDNING / ${course.courseNumber}</p><h1>${course.title}<span>.</span></h1><p class="detail-description">${course.description}</p>
        <div class="detail-facts"><div><small>KURSLÄNGD</small><strong>${course.months} ${course.months === 1 ? "månad" : "månader"}</strong></div><div><small>UTBILDNINGSFORM</small><strong>${course.type}</strong></div><div><small>KURSSTART</small><strong>${formatDate(course.date)}</strong></div></div>
      </div>
      <div class="detail-art course-art theme-${course.theme || "blue"}"><span class="course-art-kicker">${course.courseNumber}</span><span class="course-art-mark">${course.title.split(" ").slice(0, 2).map(word => word[0]).join("")}</span><span class="course-art-caption">WESTCOAST / LEARNING</span></div>
    </section>
    <section class="detail-booking"><div><p class="eyebrow">REDO ATT TA NÄSTA STEG?</p><h2>Boka din plats.</h2><p>Investera i din kompetens och kom vidare med ny kunskap.</p></div><div class="detail-price"><strong>${formatPrice(course.price)}</strong><a class="button button-primary" href="bokningar.html?course=${course.id}">Boka kursen <span>→</span></a></div></section>`;
}
