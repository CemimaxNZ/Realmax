export function cn(...values: Array<string | undefined | null | false>) {
  return values.filter(Boolean).join(' ');
}

export function formatPhone(phone: string) {
  return phone.replace(/\s+/g, ' ');
}

