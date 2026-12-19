import { ArrowUpRight, FileText, Upload, X } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { STORE_INFO } from "@/data/everbowl-menu";
import type { CareerApplicationResponse } from "@/data/journal-types";

const AVAILABILITY_OPTIONS = [
  "Full-Time",
  "Part-Time",
  "Mornings (7 AM - 1 PM)",
  "Afternoons / Closing (1 PM - 7 PM)",
  "Weekends",
] as const;

const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function CrewApplicationForm() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [availability, setAvailability] = useState<string>(AVAILABILITY_OPTIONS[1]);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeLink, setResumeLink] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<CareerApplicationResponse | null>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setErrorMessage(null);
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!hasAllowedExt) {
      setErrorMessage("Please attach a PDF, DOC, or DOCX resume file.");
      event.target.value = "";
      setResumeFile(null);
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setErrorMessage("Resume file must be 4 MB or smaller.");
      event.target.value = "";
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
  }

  function clearSelectedFile() {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function resetForm() {
    setFullName("");
    setEmail("");
    setPhone("");
    setAvailability(AVAILABILITY_OPTIONS[1]);
    clearSelectedFile();
    setResumeLink("");
    setNotes("");
    setWebsite("");
    setErrorMessage(null);
    setResult(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (fullName.trim().length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!email.trim().includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (phone.trim().length < 7) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }

    const formData = new FormData();
    formData.set("fullName", fullName.trim());
    formData.set("email", email.trim());
    formData.set("phone", phone.trim());
    formData.set("availability", availability);
    formData.set("notes", notes.trim());
    formData.set("website", website);
    if (resumeLink.trim()) {
      formData.set("resumeLink", resumeLink.trim());
    }
    if (resumeFile) {
      formData.set("resumeFile", resumeFile);
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as CareerApplicationResponse;
      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.message || "We could not submit your application right now. Please try again.",
        );
        return;
      }

      setResult(payload);
    } catch {
      setErrorMessage(
        `Network error submitting application. You can email your resume directly to ${STORE_INFO.careersEmail}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result) {
    const recipient = result.recipientEmail || STORE_INFO.careersEmail;

    return (
      <div aria-live="polite" className="bs-apply-status">
        <div className="bs-apply-status-kicker">
          {result.emailDelivered ? "APPLICATION EMAILED" : "APPLICATION SAVED"}
        </div>
        <h2 className="bs-apply-status-title">
          {result.emailDelivered
            ? `Sent to ${recipient}`
            : `Ready to email ${recipient}`}
        </h2>
        <p className="bs-apply-status-copy">{result.message}</p>

        {result.emailDelivered === false && resumeFile ? (
          <p className="bs-apply-status-copy">
            Selected resume file: <strong>{resumeFile.name}</strong> ({formatFileSize(resumeFile.size)}).
            Please attach this file in your email app after clicking the pre-filled email button below.
          </p>
        ) : null}

        {result.resumeDownloadUrl ? (
          <div className="bs-apply-resume-saved">
            <FileText aria-hidden="true" size={16} strokeWidth={2} />
            <span>Uploaded resume stored securely:</span>
            <a
              href={result.resumeDownloadUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Download resume
            </a>
          </div>
        ) : null}

        <div className="bs-apply-status-actions">
          {!result.emailDelivered && result.mailtoUrl ? (
            <a className="bs-cta-stamp" href={result.mailtoUrl}>
              <span>Open pre-filled email to {recipient}</span>
              <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
            </a>
          ) : null}
          <button className="bs-status-btn-secondary" onClick={resetForm} type="button">
            Submit another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="bs-apply-form" noValidate onSubmit={handleSubmit}>
      <div className="bs-apply-head">
        <div>
          <div className="bs-locator-label">SPOKANE VALLEY APPLICATION</div>
          <h2 className="bs-apply-heading">CREW APPLICATION</h2>
        </div>
        <span className="bs-apply-recipient">
          Hiring inbox: <a href={`mailto:${STORE_INFO.careersEmail}`}>{STORE_INFO.careersEmail}</a>
        </span>
      </div>

      {/* Visually hidden honeypot field */}
      <div aria-hidden="true" className="bs-sr-honeypot">
        <label htmlFor="crew-website">Website</label>
        <input
          autoComplete="off"
          id="crew-website"
          name="website"
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          type="text"
          value={website}
        />
      </div>

      <div className="bs-apply-grid">
        <div className="bs-apply-field">
          <label htmlFor="crew-full-name">Full Name *</label>
          <input
            autoComplete="name"
            id="crew-full-name"
            maxLength={100}
            name="fullName"
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Rivera"
            required
            type="text"
            value={fullName}
          />
        </div>

        <div className="bs-apply-field">
          <label htmlFor="crew-email">Email *</label>
          <input
            autoComplete="email"
            id="crew-email"
            maxLength={160}
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            required
            type="email"
            value={email}
          />
        </div>

        <div className="bs-apply-field">
          <label htmlFor="crew-phone">Phone *</label>
          <input
            autoComplete="tel"
            id="crew-phone"
            maxLength={30}
            name="phone"
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(509) 555-0148"
            required
            type="tel"
            value={phone}
          />
        </div>

        <div className="bs-apply-field">
          <label htmlFor="crew-availability">Availability</label>
          <select
            id="crew-availability"
            name="availability"
            onChange={(e) => setAvailability(e.target.value)}
            value={availability}
          >
            {AVAILABILITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="bs-apply-field bs-apply-field-full">
          <label htmlFor="crew-resume-link">Resume / Portfolio Attachment Link (Optional)</label>
          <input
            id="crew-resume-link"
            maxLength={500}
            name="resumeLink"
            onChange={(e) => setResumeLink(e.target.value)}
            placeholder="https://drive.google.com/... or LinkedIn / resume link"
            type="url"
            value={resumeLink}
          />
        </div>

        <div className="bs-apply-field bs-apply-field-full">
          <label htmlFor="crew-resume-file">Attach Resume File (PDF, DOC, DOCX · Max 4 MB)</label>
          <div className="bs-apply-file-row">
            <label className="bs-apply-file-trigger" htmlFor="crew-resume-file">
              <Upload aria-hidden="true" size={14} strokeWidth={2.2} />
              <span>{resumeFile ? "Replace resume file" : "Choose resume file"}</span>
            </label>
            <input
              accept=".pdf,.doc,.docx"
              className="bs-apply-file-input"
              id="crew-resume-file"
              name="resumeFile"
              onChange={handleFileChange}
              ref={fileInputRef}
              type="file"
            />
            {resumeFile ? (
              <div className="bs-apply-file-chip">
                <FileText aria-hidden="true" size={14} strokeWidth={2} />
                <span>
                  {resumeFile.name} ({formatFileSize(resumeFile.size)})
                </span>
                <button
                  aria-label="Remove attached resume file"
                  className="bs-apply-file-clear"
                  onClick={clearSelectedFile}
                  type="button"
                >
                  <X aria-hidden="true" size={14} strokeWidth={2.2} />
                </button>
              </div>
            ) : (
              <span className="bs-apply-file-hint">No file chosen (optional)</span>
            )}
          </div>
        </div>

        <div className="bs-apply-field bs-apply-field-full">
          <label htmlFor="crew-notes">Short Note &amp; Counter Experience (Optional)</label>
          <textarea
            id="crew-notes"
            maxLength={1500}
            name="notes"
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tell us about your food prep, customer service, or morning shift availability."
            rows={3}
            value={notes}
          />
        </div>
      </div>

      {errorMessage ? (
        <div className="bs-apply-error" role="alert">
          {errorMessage}
        </div>
      ) : null}

      <div className="bs-apply-footer">
        <button className="bs-apply-submit" disabled={isSubmitting} type="submit">
          <span>{isSubmitting ? "Submitting application..." : "Submit crew application"}</span>
          <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2.2} />
        </button>
        <p className="bs-apply-note">
          Sent for review by our Spokane Valley counter team ({STORE_INFO.careersEmail}).
        </p>
      </div>
    </form>
  );
}
