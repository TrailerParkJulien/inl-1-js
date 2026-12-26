const courseForm = document.querySelector("#course-form");
const courseTable = document.querySelector("#admin-course-list");
const bookingsContainer = document.querySelector("#admin-bookings");

function renderAdminStats() {
  document.querySelector("#course-count").textContent = courses.length;
  document.querySelector("#booking-count").textContent = bookings.length;
  document.querySelector("#customer-count").textContent = customers.length;
  document.querySelector("#booking-total-label").textContent = `${bookings.length} registrerade`;
}

function renderAdminCourses() {
  courseTable.innerHTML = courses.map(course => `
    <tr>
      <td><strong>${course.title}</strong><small class="table-subtitle">${formatDate(course.date)}</small></td>
      <td>${course.courseNumber}</td><td>${course.months} ${course.months === 1 ? "månad" : "månader"}</td><td>${formatPrice(course.price)}</td><td>${course.type}</td>
      <td><button class="delete-button" data-delete="${course.id}" aria-label="Ta bort ${course.title}">Ta bort</button></td>
    </tr>`).join("");
}

function renderBookings() {
  if (bookings.length === 0) {
    bookingsContainer.innerHTML = `<p class="empty-admin">Inga bokningar ännu. När en besökare bokar en kurs visas deltagaren här.</p>`;
    return;
  }

  bookingsContainer.innerHTML = courses.map(course => {
    const courseBookings = bookings.filter(booking => booking.courseId === course.id);
    if (courseBookings.length === 0) return "";
    const attendeeRows = courseBookings.map(booking => {
      const customer = customers.find(person => person.id === booking.customerId);
      if (!customer) return "";
      return `<tr><td>${customer.name}</td><td>${customer.email}</td><td>${customer.phone}</td><td>${customer.address}, ${customer.postalCode} ${customer.city}</td></tr>`;
    }).join("");
    return `<div class="attendee-group"><div class="attendee-heading"><div><strong>${course.title}</strong><small>${course.courseNumber}</small></div><span>${courseBookings.length} bokningar</span></div><div class="table-wrap"><table><thead><tr><th>Kund</th><th>E-post</th><th>Mobil</th><th>Faktureringsadress</th></tr></thead><tbody>${attendeeRows}</tbody></table></div></div>`;
  }).join("");
}

document.querySelector("#show-course-form").addEventListener("click", () => {
  courseForm.classList.remove("hidden");
  courseForm.scrollIntoView({ behavior: "smooth", block: "center" });
});
document.querySelector("#cancel-course-form").addEventListener("click", () => {
  courseForm.reset();
  courseForm.classList.add("hidden");
});

courseForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(courseForm);
  const newCourse = {
    id: Date.now(),
    title: formData.get("title").trim(),
    courseNumber: formData.get("courseNumber").trim().toUpperCase(),
    months: Number(formData.get("months")),
    price: Number(formData.get("price")),
    type: formData.get("type"),
    date: formData.get("date"),
    theme: formData.get("theme"),
    description: formData.get("description").trim()
  };

  courses.push(newCourse);
  saveData();
  courseForm.reset();
  courseForm.classList.add("hidden");
  renderAdmin();
});

courseTable.addEventListener("click", event => {
  const deleteButton = event.target.closest("[data-delete]");
  if (!deleteButton) return;
  const courseId = Number(deleteButton.dataset.delete);
  const course = getCourseById(courseId);
  if (!confirm(`Vill du ta bort "${course.title}"? Befintliga bokningar finns kvar i datan.`)) return;
  courses = courses.filter(item => item.id !== courseId);
  saveData();
  renderAdmin();
});

function renderAdmin() {
  renderAdminStats();
  renderAdminCourses();
  renderBookings();
}

document.querySelector("#today-date").textContent = new Date().toLocaleDateString("sv-SE", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
renderAdmin();
