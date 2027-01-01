let connection;

class EnquiryStorageError extends Error {
  constructor(reason) {
    super(reason);
    this.reason = reason;
  }
}

function classifyFailure(error, fallback) {
  // The exception text and topology can contain the connection string or hosts.
  const code = error?.code;
  if (code === 18 || code === 8000) return "database-authentication";
  if (code === 13) return "database-permission";
  if (code === "MODULE_NOT_FOUND" || code === "ERR_MODULE_NOT_FOUND") return "mongodb-driver-unavailable";
  if (error?.name === "MongoParseError" || error?.name === "MongoInvalidArgumentError") return "invalid-database-configuration";
  if (["MongoServerSelectionError", "MongoNetworkError", "MongoNetworkTimeoutError"].includes(error?.name)) return "database-network-or-tls";
  return fallback;
}

export function enquiryStorageFailure(error) {
  return error instanceof EnquiryStorageError ? error.reason : "database-write-unconfirmed";
}

async function connect() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) throw new EnquiryStorageError("missing-mongodb-uri");
  let client;
  try {
    const { MongoClient } = await import("mongodb");
    client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 });
    return await client.connect();
  } catch (error) {
    await client?.close().catch(() => {});
    throw new EnquiryStorageError(classifyFailure(error, "database-connect-failed"));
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
  try {
    return await collection.findOneAndUpdate(
      { _id },
      { $setOnInsert: { ...enquiry, createdAt: new Date(), emailIds: {} } },
      { upsert: true, returnDocument: "after", includeResultMetadata: false,
        timeoutMS: 8000, writeConcern: { w: "majority" } }
    );
  } catch (error) {
    throw new EnquiryStorageError(classifyFailure(error, "database-write-failed"));
  }
}

export async function recordAcceptance(_id, recipient, id) {
  const collection = await enquiries();
  await collection.updateOne({ _id }, { $set: { [`emailIds.${recipient}`]: id } }, { timeoutMS: 5000 });
}
