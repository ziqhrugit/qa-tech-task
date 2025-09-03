import request from "supertest";

const BASE_URL = "https://qa-interview-test.qa.splytech.dev";

let journeyId: string;

describe("Journeys API", () => {
  it("should create a new journey with POST /journeys", async () => {
    const newJourney = {
      pickup: { latitude: 1.3521, longitude: 103.8198 },
      dropoff: { latitude: 6.2801, longitude: 93.85 },
      passenger: { name: "John", surname: "Doe", phone_number: "+6598765432" },
      departure_date: "2025-08-15T14:30:00.000Z",
    };

    const response = await request(BASE_URL)
      .post("/api/journeys")
      .send(newJourney);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("_id");

    journeyId = response.body._id;
  });

  it("should update journey with PATCH /journeys", async () => {
    const updatedData = {
      journey_id: journeyId,
      passenger: { name: "Jane", surname: "Smith", phone_number: "+6598765432" },
    };

    const response = await request(BASE_URL)
      .patch("/api/journeys")
      .send(updatedData);

    expect(response.status).toBe(200);
    expect(response.body.passenger.name).toBe("Jane");
    expect(response.body.passenger.surname).toBe("Smith");
  });

  it("should fetch journey by id with GET /journeys/:id", async () => {
    const response = await request(BASE_URL).get(`/api/journeys/${journeyId}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("_id", journeyId);
  });
});

// 🔹 Negative Test Cases
describe("Negative Journeys API tests", () => {
  it("should return 400 when creating journey with missing pickup", async () => {
    const invalidJourney = {
      passenger: { name: "John", surname: "Doe", phone_number: "+6598765432" },
      dropoff: { latitude: 6.2801, longitude: 93.85 },
      departure_date: "2025-08-15T14:30:00.000Z",
    };

    const response = await request(BASE_URL)
      .post("/api/journeys")
      .send(invalidJourney);

    expect(response.status).toBe(400);
  });

  it("should return 404 when fetching a non-existing journey id", async () => {
    const fakeId = "ffffffffffffffffffffffff";

    const response = await request(BASE_URL).get(`/api/journeys/${fakeId}`);

    expect(response.status).toBe(404);
  });

  it("should return 400 when updating without journey_id", async () => {
    const response = await request(BASE_URL)
      .patch("/api/journeys")
      .send({ passenger: { name: "NoId" } });

    expect(response.status).toBe(400);
  });
});
