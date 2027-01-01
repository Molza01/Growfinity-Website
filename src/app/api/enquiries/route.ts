import { after } from "next/server";
import { notify } from "./notifications";
import { enquiryStorageFailure, saveEnquiry } from "./storage";
import { createHash } from "node:crypto";
import { servicesList } from "@/config/services";

const services = new Set(["General Growth Enquiry", ...servicesList.map(item => item.title)]);
const maxBytes = 16384;

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export async function POST(request: Request) {
  const invalid = () => Response.json({ saved: false }, { status: 400 });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json" ||
      request.headers.get("sec-fetch-site") === "cross-site") return invalid();

  const body = await readBody(request).catch(() => null);
  if (!body || body.website || typeof body.requestId !== "string" ||
      !/^[a-f0-9-]{36}$/i.test(body.requestId)) return invalid();

  const clean = (value: unknown) => typeof value === "string" ? value.trim() : "";
  const name = clean(body.name);
  const email = clean(body.email);
  const service = clean(body.service);
  const message = clean(body.message);
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name) || !services.has(service) ||
      email.length > 254 || !/^[a-z0-9._%+\x27-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
      message.length < 10 || message.length > 2000) return invalid();

  const enquiry = { name, email, service, message };
  // A retry of the same brief is safe even if the first response never arrived.
  const _id = createHash("sha256").update(body.requestId + JSON.stringify(enquiry)).digest("hex");
  try {
    const saved = await saveEnquiry(_id, enquiry);
    if (!saved) throw new Error("Unconfirmed write");
    after(() => notify(saved));
    return Response.json({ saved: true });
  } catch (error) {
    console.error("Unable to confirm enquiry storage:", enquiryStorageFailure(error));
    return Response.json({ saved: false }, { status: 503 });
  }
}
