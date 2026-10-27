// Shared helpers so contact enquiries can be handed to WhatsApp in one tap.
// The client's own WhatsApp opens with the enquiry pre-filled; nothing is
// auto-sent server-side (no WhatsApp Business automation yet).

export type EnquiryFields = {
  name?: string;
  business?: string;
  email: string;
  phone: string;
  service: string;
  budget?: string;
  timeline?: string;
  details: string;
};

// SoRa's two receiving numbers (E.164 digits, no "+").
export const WA_PRIMARY = "917397732494";
export const WA_SECONDARY = "919500282415";

export function waLink(digits: string, message: string) {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryMessage(f: EnquiryFields) {
  const lines = [
    "New enquiry — SoRa Innovative Solution website",
    "",
    `Name: ${f.name || "-"}`,
  ];
  if (f.business) lines.push(`Business: ${f.business}`);
  lines.push(
    `Email: ${f.email}`,
    `Phone: ${f.phone}`,
    `Service: ${f.service}`,
  );
  if (f.budget) lines.push(`Budget: ${f.budget}`);
  if (f.timeline) lines.push(`Timeline: ${f.timeline}`);
  lines.push("", "Details:", f.details);
  return lines.join("\n");
}
