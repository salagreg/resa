// Les données passent toujours par textContent : elles ne sont jamais interprétées comme du HTML
function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

async function loadRooms() {
  const res = await fetch("/api/rooms");
  const rooms = await res.json();
  document.getElementById("room").replaceChildren(
    ...rooms.map((r) => {
      const option = element("option", `${r.name} (${r.capacity} places)`);
      option.value = r.id;
      return option;
    }),
  );
}

function formatDate(value) {
  return new Date(value.replace(" ", "T")).toLocaleString("fr-FR");
}

function render(bookings) {
  document.getElementById("bookings").replaceChildren(
    ...bookings.map((b) => {
      const title = element("div");
      title.append(element("b", b.room), ` — ${b.title}`);
      const item = element("li", "", "booking");
      item.append(
        title,
        element(
          "div",
          `${formatDate(b.start_at)} → ${formatDate(b.end_at)}`,
          "when",
        ),
      );
      return item;
    }),
  );
}

async function loadBookings() {
  const res = await fetch("/api/bookings");
  render(await res.json());
}

async function search() {
  const q = document.getElementById("q").value;
  const res = await fetch("/api/bookings/search?q=" + encodeURIComponent(q));
  render(await res.json());
}

async function book(event) {
  event.preventDefault();
  const body = {
    roomId: document.getElementById("room").value,
    title: document.getElementById("title").value,
    start: document.getElementById("start").value,
    end: document.getElementById("end").value,
  };
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  const message = document.getElementById("message");
  message.textContent = res.ok ? "Réservation enregistrée" : data.error;
  message.className = res.ok ? "success" : "error";
  loadBookings();
}

document.getElementById("booking-form").addEventListener("submit", book);
document.getElementById("q").addEventListener("input", search);

loadRooms();
loadBookings();
