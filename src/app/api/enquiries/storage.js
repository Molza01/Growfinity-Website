let connection;

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing database configuration");
  try {
    // Load the Node driver only when handling a valid brief.
    const { MongoClient } = require("mongodb");
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 });
    return await client.connect();
  } catch {
    throw new Error("Cannot connect to the enquiry database");
  }
}

async function enquiries() {
  connection ??= connect().catch(error => {
    connection = undefined;
    throw error;
  });
  const client = await connection;
  return client.db(process.env.MONGODB_DB || "growfinity").collection("enquiries");
}

export async function saveEnquiry(_id, enquiry) {
  const collection = await enquiries();
  return collection.findOneAndUpdate(
    { _id },
    { $setOnInsert: { ...enquiry, createdAt: new Date(), emailIds: {} } },
    { upsert: true, returnDocument: "after", includeResultMetadata: false,
      timeoutMS: 8000, writeConcern: { w: "majority" } }
  );
}

export async function recordAcceptance(_id, recipient, id) {
  const collection = await enquiries();
  await collection.updateOne({ _id }, { $set: { [`emailIds.${recipient}`]: id } }, { timeoutMS: 5000 });
}
