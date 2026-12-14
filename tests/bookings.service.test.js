const { checkRules } = require("../src/services/bookings.service");

const COURS = {
  title: "B3 DEV",
  start_at: "2026-11-26 11:00:00",
  end_at: "2026-11-26 13:00:00",
};

function reserver(debut, fin, existantes = []) {
  return () =>
    checkRules(
      { start: `2026-11-26T${debut}`, end: `2026-11-26T${fin}` },
      existantes,
    );
}

describe("horaires d'ouverture (8h–18h)", () => {
  test.each([
    ["08:00", "10:00"],
    ["16:00", "18:00"],
  ])("accepte %s–%s", (debut, fin) => {
    expect(reserver(debut, fin)).not.toThrow();
  });

  test.each([
    ["07:59", "09:00"],
    ["17:00", "18:01"],
    ["19:00", "20:00"],
  ])("refuse %s–%s", (debut, fin) => {
    expect(reserver(debut, fin)).toThrow(/fermée/);
  });

  test("refuse une réservation qui passe la nuit", () => {
    const nuit = { start: "2026-11-26T22:00", end: "2026-11-27T01:00" };
    expect(() => checkRules(nuit, [])).toThrow(/fermée/);
  });
});

describe("durée maximale (4h)", () => {
  test("accepte 4h pile", () => {
    expect(reserver("08:00", "12:00")).not.toThrow();
  });

  test("refuse 4h01", () => {
    expect(reserver("08:00", "12:01")).toThrow(/4 heures/);
  });
});

describe("chevauchements avec un cours de 11h à 13h", () => {
  test.each([
    ["englobe le cours (ticket #14)", "10:30", "13:30"],
    ["même créneau", "11:00", "13:00"],
    ["à l'intérieur du cours", "11:30", "12:30"],
    ["déborde sur le début", "10:00", "11:30"],
    ["déborde sur la fin", "12:30", "14:00"],
    ["même début, fin plus tardive", "11:00", "14:00"],
  ])("refuse : %s", (_cas, debut, fin) => {
    expect(reserver(debut, fin, [COURS])).toThrow(/déjà réservé/);
  });

  test.each([
    ["se termine quand le cours commence", "09:00", "11:00"],
    ["commence quand le cours se termine", "13:00", "15:00"],
  ])("accepte : %s", (_cas, debut, fin) => {
    expect(reserver(debut, fin, [COURS])).not.toThrow();
  });
});
