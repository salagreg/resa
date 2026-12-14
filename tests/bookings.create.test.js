jest.mock("../src/repositories/bookings.repository");
jest.mock("../src/repositories/rooms.repository");

const bookings = require("../src/repositories/bookings.repository");
const rooms = require("../src/repositories/rooms.repository");
const { createBooking } = require("../src/services/bookings.service");

const VALIDE = {
  roomId: "2",
  title: " Réunion ",
  start: "2026-11-26T09:00",
  end: "2026-11-26T10:00",
};

beforeEach(() => {
  jest.resetAllMocks();
  rooms.findById.mockResolvedValue({ id: 2, name: "F205" });
  bookings.findByRoom.mockResolvedValue([]);
  bookings.insert.mockImplementation(async (booking) => booking);
});

test("enregistre une réservation valide", async () => {
  await expect(createBooking(VALIDE)).resolves.toEqual({
    ...VALIDE,
    roomId: 2,
    title: "Réunion",
  });
});

test.each([
  ["salle absente", { roomId: "" }, /salle/],
  ["salle non numérique", { roomId: "abc" }, /salle/],
  ["titre vide", { title: "   " }, /objet/],
  ["titre absent", { title: undefined }, /objet/],
  ["début absent", { start: "" }, /début est invalide/],
  ["date inexistante", { start: "2026-02-31T09:00" }, /début est invalide/],
  ["fin mal formée", { end: "demain" }, /fin est invalide/],
  ["fin avant début", { end: "2026-11-26T08:00" }, /après/],
  ["fin égale au début", { end: "2026-11-26T09:00" }, /après/],
])("refuse : %s", async (_cas, champ, message) => {
  await expect(createBooking({ ...VALIDE, ...champ })).rejects.toMatchObject({
    code: "BOOKING_RULE",
    message: expect.stringMatching(message),
  });
  expect(bookings.insert).not.toHaveBeenCalled();
});

test("refuse une salle inexistante", async () => {
  rooms.findById.mockResolvedValue(undefined);
  await expect(createBooking(VALIDE)).rejects.toMatchObject({
    code: "BOOKING_RULE",
  });
});

test("signale un conflit de créneau", async () => {
  bookings.findByRoom.mockResolvedValue([
    {
      title: "Cours",
      start_at: "2026-11-26 09:30:00",
      end_at: "2026-11-26 11:00:00",
    },
  ]);
  await expect(createBooking(VALIDE)).rejects.toMatchObject({
    code: "BOOKING_CONFLICT",
  });
});
