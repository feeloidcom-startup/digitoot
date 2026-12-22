import dotenv from "dotenv";
import fs from "fs";
import admin from "firebase-admin";

dotenv.config();

async function testFirebase() {
  try {
    const file = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

    if (!file || !fs.existsSync(file)) {
      throw new Error("Firebase service account file not found.");
    }

    const serviceAccount = JSON.parse(fs.readFileSync(file, "utf8"));

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: process.env.FIREBASE_PROJECT_ID,
    });

    const db = admin.firestore();

    await db.collection("digitoot_system").doc("connection_test").set({
      status: "connected",
      testedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log("Firebase connection successful.");
    console.log("Firestore write test successful.");
    process.exit(0);
  } catch (error) {
    console.error("Firebase test failed:", error);
    process.exit(1);
  }
}

testFirebase();
