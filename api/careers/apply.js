import crypto from "node:crypto";

const RESUMES_RECIPIENT = "everbowl1209@ebfranchise.com";
const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const DEFAULT_CREW_ROLE = "Spokane Valley Crew";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeFilename(name) {
  const base = String(name || "resume").split(/[\\/]/).pop() ?? "resume";
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/_{2,}/g, "_");
  return cleaned.slice(0, 120) || "resume";
}

function validateResumeMagicBytes(ext, bytes) {
  if (ext === "pdf") {
    const valid =
      bytes.length >= 5 &&
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d;
    return { valid, mime: "application/pdf" };
  }

  if (ext === "docx") {
    const valid =
      bytes.length >= 4 &&
      bytes[0] === 0x50 &&
      bytes[1] === 0x4b &&
      bytes[2] === 0x03 &&
      bytes[3] === 0x04;
    return {
      valid,
      mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };
  }

  const valid =
    bytes.length >= 4 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0;
  return { valid, mime: "application/msword" };
}

function validateFields(formData) {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const rawRole = String(formData.get("role") ?? "").trim();
  const role = rawRole ? rawRole.slice(0, 80) : DEFAULT_CREW_ROLE;
  const availability = String(formData.get("availability") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const resumeLink = String(formData.get("resumeLink") ?? "").trim();

  if (fullName.length < 2 || fullName.length > 100) {
    return { ok: false, message: "Enter your full name (2 to 100 characters)." };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { ok: false, message: "Enter a valid email address." };
  }
  if (phone.length < 7 || phone.length > 30) {
    return { ok: false, message: "Enter a valid phone number." };
  }
  if (availability.length < 2 || availability.length > 80) {
    return { ok: false, message: "Select your availability." };
  }
  if (notes.length > 1500) {
    return { ok: false, message: "Notes must be 1,500 characters or fewer." };
  }
  if (resumeLink.length > 500) {
    return { ok: false, message: "Resume link must be 500 characters or fewer." };
  }
  if (resumeLink) {
    try {
      const parsed = new URL(resumeLink);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return { ok: false, message: "Resume link must be a valid http(s) URL." };
      }
    } catch {
      return { ok: false, message: "Resume link must be a valid http(s) URL." };
    }
  }

  return {
    ok: true,
    fields: { fullName, email, phone, role, availability, notes, resumeLink },
  };
}

function buildMailtoUrl({ fullName, email, phone, role, availability, notes, resumeLink, resumeFilename }) {
  const subject = `Everbowl Spokane Valley Application: ${fullName}`;
  const lines = [
    "Everbowl Spokane Valley - Crew Application",
    "",
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Team: ${role}`,
    `Availability: ${availability}`,
  ];
  if (resumeFilename) {
    lines.push(`Selected Resume File: ${resumeFilename} (please attach before sending)`);
  }
  if (resumeLink) {
    lines.push(`External Resume / LinkedIn Link: ${resumeLink}`);
  }
  if (notes) {
    lines.push("", "Experience / Notes:", notes);
  }
  const body = lines.join("\n");
  return `mailto:${RESUMES_RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function POST(request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ ok: false, message: "Invalid form submission." }, { status: 400 });
  }

  const honeypot = String(formData.get("website") ?? "").trim();
  if (honeypot.length > 0) {
    return Response.json({ ok: true, message: "Thank you." });
  }

  const validation = validateFields(formData);
  if (!validation.ok) {
    return Response.json({ ok: false, message: validation.message }, { status: 400 });
  }

  const fields = validation.fields;
  const appId = crypto.randomUUID();

  let uploadedBytes = null;
  let resumeFilename = null;

  const rawFile = formData.get("resumeFile");
  if (rawFile && typeof rawFile === "object" && typeof rawFile.arrayBuffer === "function" && rawFile.size > 0) {
    if (rawFile.size > MAX_RESUME_BYTES) {
      return Response.json(
        { ok: false, message: "Resume file must be 4 MB or smaller." },
        { status: 400 },
      );
    }

    const safeName = sanitizeFilename(rawFile.name);
    const extMatch = safeName.toLowerCase().match(/\.(pdf|docx|doc)$/);
    if (!extMatch) {
      return Response.json(
        { ok: false, message: "Resume must be a .pdf, .doc, or .docx file." },
        { status: 400 },
      );
    }

    const ext = extMatch[1];
    const bytes = new Uint8Array(await rawFile.arrayBuffer());
    const magic = validateResumeMagicBytes(ext, bytes);
    if (!magic.valid) {
      return Response.json(
        {
          ok: false,
          message: "Uploaded file content does not match a valid PDF, DOC, or DOCX resume.",
        },
        { status: 400 },
      );
    }

    uploadedBytes = bytes;
    resumeFilename = safeName;
  }

  const mailtoUrl = buildMailtoUrl({
    ...fields,
    resumeFilename,
  });

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const textLines = [
      "New Crew Application - Everbowl Spokane Valley",
      "",
      `Application ID: ${appId}`,
      `Name: ${fields.fullName}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Role: ${fields.role}`,
      `Availability: ${fields.availability}`,
      fields.resumeLink ? `External Resume Link: ${fields.resumeLink}` : null,
      resumeFilename ? `Attached Resume: ${resumeFilename}` : null,
      fields.notes ? `\nExperience / Notes:\n${fields.notes}` : null,
    ].filter((line) => line !== null);

    const htmlBody = [
      "<h2>New Crew Application - Everbowl Spokane Valley</h2>",
      `<p><strong>Application ID:</strong> ${escapeHtml(appId)}</p>`,
      `<p><strong>Name:</strong> ${escapeHtml(fields.fullName)}</p>`,
      `<p><strong>Email:</strong> ${escapeHtml(fields.email)}</p>`,
      `<p><strong>Phone:</strong> ${escapeHtml(fields.phone)}</p>`,
      `<p><strong>Role:</strong> ${escapeHtml(fields.role)}</p>`,
      `<p><strong>Availability:</strong> ${escapeHtml(fields.availability)}</p>`,
      fields.resumeLink
        ? `<p><strong>External Resume Link:</strong> <a href="${escapeHtml(fields.resumeLink)}">${escapeHtml(fields.resumeLink)}</a></p>`
        : "",
      resumeFilename
        ? `<p><strong>Attached Resume:</strong> ${escapeHtml(resumeFilename)}</p>`
        : "",
      fields.notes
        ? `<p><strong>Experience / Notes:</strong><br/>${escapeHtml(fields.notes).replace(/\n/g, "<br/>")}</p>`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    const resendPayload = {
      from: process.env.RESEND_FROM_EMAIL || "Everbowl Spokane Valley <onboarding@resend.dev>",
      to: [RESUMES_RECIPIENT],
      reply_to: fields.email,
      subject: `Everbowl Spokane Valley Application: ${fields.fullName}`,
      text: textLines.join("\n"),
      html: htmlBody,
    };

    if (uploadedBytes && resumeFilename) {
      resendPayload.attachments = [
        {
          filename: resumeFilename,
          content: Buffer.from(uploadedBytes).toString("base64"),
        },
      ];
    }

    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resendPayload),
        signal: AbortSignal.timeout(8000),
      });

      if (emailRes.ok) {
        return Response.json({
          ok: true,
          applicationId: appId,
          emailDelivered: true,
          recipientEmail: RESUMES_RECIPIENT,
          message: `Application received and emailed to ${RESUMES_RECIPIENT}.`,
        });
      }
      console.error("Resend API returned non-OK status:", emailRes.status);
    } catch (err) {
      console.error("Resend API call failed:", err instanceof Error ? err.message : "unknown");
    }
  }

  return Response.json({
    ok: true,
    applicationId: appId,
    emailDelivered: false,
    mailtoUrl,
    recipientEmail: RESUMES_RECIPIENT,
    message: `Application details prepared. Click below to open your pre-filled email to ${RESUMES_RECIPIENT}.`,
  });
}
