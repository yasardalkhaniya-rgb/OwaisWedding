export function isPlaceholderPhone(phone: string): boolean {
  return /x/i.test(phone) || phone.replace(/\D/g, "").length < 8;
}

export function sanitizeDialNumber(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}
