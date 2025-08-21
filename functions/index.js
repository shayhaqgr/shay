const { onCall } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions");
const admin = require("firebase-admin");

setGlobalOptions({ maxInstances: 10 });

// Initialize Firebase Admin SDK
admin.initializeApp();

const db = admin.firestore();

/**
 * This function sets custom claims for the admin email.
 * You only need to run this once per new admin user.
 */
exports.setAdmin = onCall(async (request) => {
  const adminEmail = "magicalsh3838@gmail.com"; // your admin email
  const user = await admin.auth().getUserByEmail(adminEmail);

  // Set custom claim "admin: true"
  await admin.auth().setCustomUserClaims(user.uid, { admin: true });

  return { message: `Admin claim set for ${adminEmail}` };
});

/**
 * Example callable function to check if current user is admin
 */
exports.checkAdmin = onCall(async (request) => {
  const uid = request.auth?.uid;

  if (!uid) {
    throw new Error("Not authenticated");
  }

  const user = await admin.auth().getUser(uid);
  return { admin: user.customClaims?.admin === true };
});

/**
 * Create a new client (Auth + Firestore)
 */
exports.createClient = onCall(async (request) => {
  try {
    const data = request.data;

    // Generate a random temporary password
    const tempPassword = Math.random().toString(36).slice(-8);

    // Create Firebase Auth user
    const userRecord = await admin.auth().createUser({
      email: data.email,
      password: tempPassword,
      displayName: data.name,
    });

    // Store details in Firestore
    await db.collection("clients").doc(userRecord.uid).set({
      clientId: data.clientId,
      email: data.email,
      name: data.name,
      contact: data.contact,
      amount: data.amount,
      paymentDate: data.paymentDate,
      status: "Pending",
    });

    return { uid: userRecord.uid, tempPassword };
  } catch (error) {
    throw new Error(error.message);
  }
});
