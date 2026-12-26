const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");
const selectedCourse = getCourseById(new URLSearchParams(window.location.search).get("course"));
const summary = document.querySelector("#booking-summary");

// Visa svenska felmeddelanden när obligatoriska fält saknas.
bookingForm.querySelectorAll("input[required]").forEach(input => {
  input.addEventListener("invalid", () => {
    if (input.validity.valueMissing) {
      input.setCustomValidity("Hoppsan, du verkar ha glömt att fylla i denna ruta.");
    } else if (input.validity.typeMismatch && input.type === "email") {
      input.setCustomValidity("Hoppsan, ange en giltig e-postadress.");
    }
  });

  // Ta bort det egna felmeddelandet när användaren börjar rätta fältet.
  input.addEventListener("input", () => {
    input.setCustomValidity("");
  });
});


if (!selectedCourse) {
  summary.innerHTML = `<h2>Välj en kurs först</h2><p>Gå tillbaka till kursutbudet och välj den utbildning du vill boka.</p><a class="text-link" href="index.html">Visa kurser →</a>`;
  bookingForm.classList.add("hidden");
} else {
  summary.innerHTML = `<p class="eyebrow">DIN BOKNING</p><div class="summary-art theme-${selectedCourse.theme || "blue"}">${selectedCourse.courseNumber}</div><h2>${selectedCourse.title}</h2><p>${selectedCourse.type} · ${selectedCourse.months} ${selectedCourse.months === 1 ? "månad" : "månader"}</p><p class="summary-date">Kursstart: ${formatDate(selectedCourse.date)}</p><div class="summary-total"><span>Pris</span><strong>${formatPrice(selectedCourse.price)}</strong></div>`;
}

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!selectedCourse) return;

  const formData = new FormData(bookingForm);
  const customer = {
    id: Date.now(),
    name: formData.get("name").trim(),
    address: formData.get("address").trim(),
    postalCode: formData.get("postalCode").trim(),
    city: formData.get("city").trim(),
    email: formData.get("email").trim(),
    phone: formData.get("phone").trim()
  };

  const booking = {
    id: Date.now(),
    courseId: selectedCourse.id,
    customerId: customer.id,
    createdAt: new Date().toISOString()
  };

  customers.push(customer);
  bookings.push(booking);
  saveData();

  bookingForm.reset();
  bookingMessage.textContent = `Tack ${customer.name}! Din bokningsförfrågan för ${selectedCourse.title} är registrerad.`;
  bookingMessage.classList.remove("hidden");
  bookingForm.querySelector('button[type="submit"]').disabled = true;
  bookingForm.querySelector('button[type="submit"]').textContent = "Bokning registrerad ✓";
});
