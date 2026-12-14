const _ = require("lodash");
const repository = require("../repositories/bookings.repository");
const roomsRepository = require("../repositories/rooms.repository");

const OPENING_HOUR = 8;
const CLOSING_HOUR = 18;
const MAX_DURATION_MS = 4 * 60 * 60 * 1000;

const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/;
const MAX_ROOM_ID = 2147483647; // INTEGER PostgreSQL

// Saisie ou règle non respectée → 400
class BookingRuleError extends Error {
  constructor(message) {
    super(message);
    this.code = "BOOKING_RULE";
  }
}

// Créneau déjà pris → 409
class BookingConflictError extends Error {
  constructor(message) {
    super(message);
    this.code = "BOOKING_CONFLICT";
  }
}

function toDate(value) {
  return new Date(String(value).replace(" ", "T"));
}

function minutesOfDay(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function overlaps(a, b) {
  return a.start < b.end && b.start < a.end;
}

function isValidDate(value) {
  if (typeof value !== "string" || !DATE_FORMAT.test(value)) return false;
  // Date peut décaler un 31 février en mars : on compare avec la saisie
  const date = new Date(`${value}Z`);
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().startsWith(value.slice(0, 16))
  );
}

function validateInput(input) {
  const { roomId, title, start, end } = input ?? {};
  const id = /^\d+$/.test(String(roomId)) ? Number(roomId) : 0;
  if (id < 1 || id > MAX_ROOM_ID) {
    throw new BookingRuleError("Choisis une salle");
  }
  if (typeof title !== "string" || title.trim() === "") {
    throw new BookingRuleError("L'objet de la réservation est obligatoire");
  }
  if (!isValidDate(start)) {
    throw new BookingRuleError("La date de début est invalide");
  }
  if (!isValidDate(end)) {
    throw new BookingRuleError("La date de fin est invalide");
  }
  if (toDate(end) <= toDate(start)) {
    throw new BookingRuleError("La date de fin doit être après celle de début");
  }
  return { roomId: id, title: title.trim(), start, end };
}

function checkRules(booking, existing) {
  const start = toDate(booking.start);
  const end = toDate(booking.end);
  if (
    start.toDateString() !== end.toDateString() ||
    minutesOfDay(start) < OPENING_HOUR * 60 ||
    minutesOfDay(end) > CLOSING_HOUR * 60
  ) {
    throw new BookingRuleError(
      "La salle est fermée sur ce créneau (ouverture 8h–18h)",
    );
  }
  if (end - start > MAX_DURATION_MS) {
    throw new BookingRuleError("Une réservation dure 4 heures au maximum");
  }
  const clash = existing.find((other) =>
    overlaps(
      { start, end },
      { start: toDate(other.start_at), end: toDate(other.end_at) },
    ),
  );
  if (clash) {
    throw new BookingConflictError(`Créneau déjà réservé : ${clash.title}`);
  }
}

async function listBookings() {
  return _.sortBy(await repository.findAll(), "start_at");
}

async function searchBookings(q) {
  return repository.search(q);
}

async function createBooking(input) {
  const booking = validateInput(input);
  if (!(await roomsRepository.findById(booking.roomId))) {
    throw new BookingRuleError("Cette salle n'existe pas");
  }
  checkRules(booking, await repository.findByRoom(booking.roomId));
  return repository.insert(booking);
}

module.exports = {
  listBookings,
  searchBookings,
  createBooking,
  checkRules,
  BookingRuleError,
  BookingConflictError,
};
