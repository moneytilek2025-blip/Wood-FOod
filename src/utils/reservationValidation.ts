export interface ReservationFormValues {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

export type ReservationErrors = Partial<Record<keyof ReservationFormValues, string>>;

export function validateReservationForm(
  values: ReservationFormValues,
  todayIso: string,
): ReservationErrors {
  const errors: ReservationErrors = {};

  const trimmedName = values.fullName.trim();
  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  if (!values.date) {
    errors.date = 'Please select a dining date.';
  } else if (values.date < todayIso) {
    errors.date = 'Please choose today or a future date.';
  }

  if (!values.time) {
    errors.time = 'Please choose a preferred seating time.';
  }

  const guestCount = Number(values.guests);
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
    errors.guests = 'Party size must be between 1 and 20 guests.';
  }

  return errors;
}

export function generateBookingReference(date: string, fullName: string): string {
  const datePart = date.replace(/-/g, '').slice(-4) || '0000';
  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
    .padEnd(2, 'W');
  return `WF-${datePart}-${initials}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
