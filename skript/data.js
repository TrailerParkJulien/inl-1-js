// Kurs- och bokningsdata. Webbläsaren sparar ändringar lokalt med localStorage.
const defaultCourses = [
  { id: 1, title: "JavaScript – från grunden", courseNumber: "JS101", months: 2, price: 7495, type: "Klassrum", date: "2027-02-15", theme: "blue", description: "Lär dig grunderna i JavaScript och skapa interaktiva webbplatser. Vi går igenom variabler, funktioner, arrayer, objekt och händelser." },
  { id: 2, title: "Modern HTML & CSS", courseNumber: "WEB101", months: 2, price: 5495, type: "Distans", date: "2027-03-08", theme: "orange", description: "Bygg tillgängliga och responsiva webbplatser med modern HTML och CSS. Kursen varvar teori med praktiska övningar." },
  { id: 3, title: "UX och användbarhet", courseNumber: "UX101", months: 1, price: 6295, type: "Klassrum", date: "2027-03-22", theme: "green", description: "Lär dig grunderna i användarcentrerad design, research, prototyper och hur du skapar digitala tjänster som fungerar för människor." },
  { id: 4, title: "Digital projektledning", courseNumber: "DP101", months: 3, price: 8295, type: "Distans", date: "2027-04-12", theme: "purple", description: "Få verktyg för att planera, leda och följa upp digitala projekt. Vi går igenom agila arbetssätt, kommunikation och prioritering." },
  { id: 5, title: "JavaScript – fördjupning", courseNumber: "JS102", months: 2, price: 6995, type: "Klassrum", date: "2027-05-03", theme: "orange", description: "Ta nästa steg i JavaScript med DOM-manipulation, moduler, asynkron kod och strukturering av större applikationer." },
  { id: 6, title: "Tillgänglig webbdesign", courseNumber: "UX102", months: 1, price: 3495, type: "Distans", date: "2027-05-17", theme: "blue", description: "Lär dig skapa digitala gränssnitt som fler kan använda. Fokus ligger på semantik, kontraster, tangentbordsnavigering och WCAG." }
];

function readStorage(key, fallback) {
  try {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : fallback;
  } catch (error) {
    console.error("Kunde inte läsa sparad data:", error);
    return fallback;
  }
}

let courses = readStorage("westcoast_courses_v3", defaultCourses);
let bookings = readStorage("westcoast_bookings", []);
let customers = readStorage("westcoast_customers", []);

function saveData() {
  localStorage.setItem("westcoast_courses_v3", JSON.stringify(courses));
  localStorage.setItem("westcoast_bookings", JSON.stringify(bookings));
  localStorage.setItem("westcoast_customers", JSON.stringify(customers));
}

function getCourseById(id) {
  return courses.find(course => course.id === Number(id));
}

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("sv-SE", {
    year: "numeric", month: "long", day: "numeric"
  });
}

function formatPrice(price) {
  return `${Number(price).toLocaleString("sv-SE")} kr`;
}
