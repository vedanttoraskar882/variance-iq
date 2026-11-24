import type { PilotSubmission, PilotFormData } from "../types";

export const LEGACY_STORAGE_KEY = "varianceiq_pilot_submissions";
export const STORAGE_KEY = "fincelora_pilot_submissions";
export const MIGRATION_FLAG_KEY = "fincelora_migration_completed";

function parseSubmissions(raw: string | null): PilotSubmission[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getStorage(): Storage | null {
  if (typeof window !== "undefined" && window.localStorage) {
    return window.localStorage;
  }
  if (typeof localStorage !== "undefined") {
    return localStorage;
  }
  return null;
}

/**
 * Safe, idempotent data migration that preserves legacy submissions
 * without overwriting, data loss, or duplicates.
 */
export function migratePilotSubmissions(): void {
  try {
    const storage = getStorage();
    if (!storage) return;

    const legacyRaw = storage.getItem(LEGACY_STORAGE_KEY);
    if (!legacyRaw) return;

    const legacySubmissions = parseSubmissions(legacyRaw);
    if (legacySubmissions.length === 0) return;

    const currentRaw = storage.getItem(STORAGE_KEY);
    const currentSubmissions = parseSubmissions(currentRaw);

    const seen = new Set<string>();
    const merged: PilotSubmission[] = [];

    // Prioritise current items first
    for (const sub of currentSubmissions) {
      const key = `${sub.emailAddress?.toLowerCase().trim()}_${sub.submissionDateTime}`;
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(sub);
      }
    }

    // Merge in legacy entries
    for (const sub of legacySubmissions) {
      const key = `${sub.emailAddress?.toLowerCase().trim()}_${sub.submissionDateTime}`;
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(sub);
      }
    }

    // Store safely in new storage key
    storage.setItem(STORAGE_KEY, JSON.stringify(merged));

    // Verify storage succeeded
    const verified = storage.getItem(STORAGE_KEY);
    if (verified !== null) {
      storage.setItem(MIGRATION_FLAG_KEY, "true");
    }
    // Do NOT delete legacy data - preserved as required!
  } catch (err) {
    console.warn("Fincelora pilot submission migration non-fatal error:", err);
  }
}

// Auto-run migration
migratePilotSubmissions();

export function savePilotSubmission(
  formData: PilotFormData
): PilotSubmission {
  // Ensure migration has been executed
  migratePilotSubmissions();

  const submission: PilotSubmission = {
    fullName: formData.fullName.trim(),
    phoneNumber: formData.phoneNumber.trim(),
    emailAddress: formData.emailAddress.trim(),
    organisationName: formData.organisationName.trim(),
    submissionDateTime: new Date().toISOString(),
  };

  if (
    !submission.fullName ||
    !submission.phoneNumber ||
    !submission.emailAddress ||
    !submission.organisationName
  ) {
    throw new Error("Please complete all required fields.");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(submission.emailAddress)) {
    throw new Error("Please enter a valid email address.");
  }

  const phonePattern = /^\+?[\d\s().-]+$/;
  const phoneDigits = submission.phoneNumber.replace(/\D/g, "");
  if (
    !phonePattern.test(submission.phoneNumber) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    throw new Error("Please enter a valid phone number.");
  }

  const storage = getStorage();
  if (!storage) {
    throw new Error("Local storage is not available in this environment.");
  }

  const storedData = storage.getItem(STORAGE_KEY);
  let existingSubmissions: PilotSubmission[] = [];

  if (storedData !== null) {
    let parsedData;
    try {
      parsedData = JSON.parse(storedData);
    } catch {
      throw new Error(
        "Existing submission data could not be read. It has been preserved."
      );
    }

    if (!Array.isArray(parsedData)) {
      throw new Error(
        "Existing submission data is invalid. It has not been overwritten."
      );
    }

    existingSubmissions = parsedData;
  }

  const updatedSubmissions = [
    ...existingSubmissions,
    submission,
  ];

  storage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedSubmissions)
  );

  return submission;
}

export function getStoredSubmissions(): PilotSubmission[] {
  try {
    migratePilotSubmissions();
    const storage = getStorage();
    if (!storage) return [];
    const stored = storage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
