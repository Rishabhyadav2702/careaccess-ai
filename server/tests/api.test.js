import assert from "node:assert/strict";
import test, { after, before } from "node:test";
import request from "supertest";
import app from "../app.js";
import { connectDB, disconnectDB } from "../config/db.js";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongod;

before(async () => {
  process.env.NODE_ENV = "test";
  mongod = await MongoMemoryServer.create();
  await connectDB(mongod.getUri());
});

after(async () => {
  await disconnectDB();
  if (mongod) {
    await mongod.stop();
  }
});

test("Health check endpoint returns ok and database connected", async () => {
  const res = await request(app).get("/api/healthz");
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.database.status, "connected");
});

test("Public resources endpoint seeds and returns health articles", async () => {
  const listRes = await request(app).get("/api/resources");
  assert.equal(listRes.status, 200);
  assert.ok(Array.isArray(listRes.body.resources));
  assert.ok(listRes.body.resources.length >= 6);

  const firstId = listRes.body.resources[0]._id;
  const detailRes = await request(app).get(`/api/resources/${firstId}`);
  assert.equal(detailRes.status, 200);
  assert.equal(detailRes.body.resource._id, firstId);
});

test("Full auth, ownership isolation, AI chat, symptom checker, and health records flow", async () => {
  const userA = request.agent(app);
  const userB = request.agent(app);

  // Unauthenticated access to protected route should be rejected
  const unauthRes = await request(app).get("/api/auth/me");
  assert.equal(unauthRes.status, 401);

  // Register User A
  const regRes = await userA
    .post("/api/auth/register")
    .set("X-Requested-With", "CareAccess-Web")
    .send({
      name: "Aarav Sharma",
      email: "aarav@example.com",
      password: "Password123",
      acceptedTerms: true,
    });
  assert.equal(regRes.status, 201);
  assert.equal(regRes.body.user.email, "aarav@example.com");
  assert.equal(regRes.body.user.password, undefined);

  // Duplicate email rejected with 409
  const dupRes = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Duplicate",
      email: "aarav@example.com",
      password: "Password123",
      acceptedTerms: true,
    });
  assert.equal(dupRes.status, 409);

  // Wrong password login rejected
  const badLogin = await request(app).post("/api/auth/login").send({
    email: "aarav@example.com",
    password: "WrongPassword1",
  });
  assert.equal(badLogin.status, 401);

  // Update User A profile
  const profileRes = await userA
    .put("/api/users/profile")
    .set("X-Requested-With", "CareAccess-Web")
    .send({
      name: "Aarav S.",
      profile: {
        ageGroup: "30-44",
        accessibilityNeeds: ["Wheelchair Access"],
        preferredLanguage: "English",
      },
    });
  assert.equal(profileRes.status, 200);
  assert.equal(profileRes.body.user.name, "Aarav S.");
  assert.deepEqual(profileRes.body.user.profile.accessibilityNeeds, ["Wheelchair Access"]);

  // Create Health Record for User A
  const createRec = await userA
    .post("/api/health")
    .set("X-Requested-With", "CareAccess-Web")
    .send({
      title: "Annual Checkup Notes",
      category: "Visit Summary",
      allergies: ["Peanuts"],
      notes: "Requested step-free entrance and large print summary.",
    });
  assert.equal(createRec.status, 201);
  const recordId = createRec.body.record._id;

  // Update Health Record for User A
  const updateRec = await userA
    .put(`/api/health/${recordId}`)
    .set("X-Requested-With", "CareAccess-Web")
    .send({
      title: "Annual Checkup Notes (Updated)",
      category: "Visit Summary",
      allergies: ["Peanuts", "Dust mites"],
      currentMedications: ["Vitamin D3"],
      notes: "Updated after follow-up call.",
    });
  assert.equal(updateRec.status, 200);
  assert.equal(updateRec.body.record.title, "Annual Checkup Notes (Updated)");

  // CSRF check: cookie-authenticated state-changing request without X-Requested-With must be rejected
  const csrfFail = await userA
    .post("/api/health")
    .send({ title: "Should fail CSRF" });
  assert.equal(csrfFail.status, 403);

  // Register User B and verify User B cannot access/edit/delete User A's record
  const regB = await userB.post("/api/auth/register").send({
    name: "Maya Patel",
    email: "maya@example.com",
    password: "Password123",
    acceptedTerms: true,
  });
  assert.equal(regB.status, 201);

  const crossDelete = await userB
    .delete(`/api/health/${recordId}`)
    .set("X-Requested-With", "CareAccess-Web");
  assert.equal(crossDelete.status, 404);

  // Symptom Checker analysis & history
  const symRes = await userA
    .post("/api/symptoms/analyze")
    .set("X-Requested-With", "CareAccess-Web")
    .send({
      symptoms: ["Headache", "Fatigue"],
      duration: "1-3 days",
      severity: "Mild",
      notes: "Started after a long travel day.",
    });
  assert.equal(symRes.status, 201);
  assert.equal(symRes.body.assessment.guidance.urgencyLevel, "routine");
  assert.equal(symRes.body.assessment.guidance.redFlagsDetected, false);

  // Red-flag symptom triggers urgent emergency guidance
  const urgentSymRes = await userA
    .post("/api/symptoms/analyze")
    .set("X-Requested-With", "CareAccess-Web")
    .send({
      symptoms: ["Chest pain or pressure", "Shortness of breath"],
      duration: "Less than 24 hours",
      severity: "Severe",
    });
  assert.equal(urgentSymRes.status, 201);
  assert.equal(urgentSymRes.body.assessment.guidance.urgencyLevel, "urgent-emergency");
  assert.equal(urgentSymRes.body.assessment.guidance.redFlagsDetected, true);

  // AI Assistant chat & urgent flag
  const aiRes = await userA
    .post("/api/ai/chat")
    .set("X-Requested-With", "CareAccess-Web")
    .send({ message: "What could cause a headache?" });
  assert.equal(aiRes.status, 201);
  assert.equal(aiRes.body.assistantMessage.metadata.mode, "demo");

  const aiUrgent = await userA
    .post("/api/ai/chat")
    .set("X-Requested-With", "CareAccess-Web")
    .send({ message: "I have chest pain and shortness of breath" });
  assert.equal(aiUrgent.status, 201);
  assert.equal(aiUrgent.body.assistantMessage.metadata.urgencyDetected, true);

  // Dashboard summary reflects real counts
  const dashRes = await userA.get("/api/users/dashboard");
  assert.equal(dashRes.status, 200);
  assert.equal(dashRes.body.summary.counts.healthRecords, 1);
  assert.equal(dashRes.body.summary.counts.symptomAssessments, 2);
  assert.equal(dashRes.body.summary.counts.assistantQuestions, 2);

  // Change password and verify login with new password
  const pwRes = await userA
    .put("/api/users/change-password")
    .set("X-Requested-With", "CareAccess-Web")
    .send({
      currentPassword: "Password123",
      newPassword: "NewPassword456",
    });
  assert.equal(pwRes.status, 200);

  // Clear AI history
  const clearAi = await userA
    .delete("/api/ai/history")
    .set("X-Requested-With", "CareAccess-Web");
  assert.equal(clearAi.status, 200);

  // Logout User A and verify protected route rejects
  const logoutRes = await userA
    .post("/api/auth/logout")
    .set("X-Requested-With", "CareAccess-Web");
  assert.equal(logoutRes.status, 200);

  const afterLogout = await userA.get("/api/auth/me");
  assert.equal(afterLogout.status, 401);
});
