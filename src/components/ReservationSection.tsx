import React, { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';
import type {
  ReservationErrors,
  ReservationFormValues,
} from '../utils/reservationValidation';
import {
  generateBookingReference,
  getTodayIsoDate,
  validateReservationForm,
} from '../utils/reservationValidation';
import { SectionDivider } from './WoodEmblems';

const TIME_SLOTS = ['12:00', '13:30', '17:30', '18:30', '19:30', '20:30', '21:30'];

interface ConfirmedBooking extends ReservationFormValues {
  referenceCode: string;
}

export function ReservationSection() {
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const [values, setValues] = useState<ReservationFormValues>({
    fullName: '',
    phone: '',
    date: '',
    time: '19:30',
    guests: '2',
    specialRequests: '',
  });
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [confirmation, setConfirmation] = useState<ConfirmedBooking | null>(null);

  const handleChange = (field: keyof ReservationFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateReservationForm(values, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setConfirmation({
      ...values,
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      referenceCode: generateBookingReference(values.date, values.fullName),
    });
  };

  const inputBaseClass = (hasError?: boolean) =>
    `w-full bg-[#0A0908] border ${
      hasError ? 'border-[#D97757]' : 'border-[#C9A15B]/30 focus:border-[#DFBD7C]'
    } px-4 py-3 text-[14.5px] text-[#FFFFFF] placeholder:text-[#F1E8D8]/35 focus:outline-none transition-colors`;

  return (
    <section id="reservation" className="relative bg-[#080807] py-20 lg:py-28">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal-up">
          <SectionDivider label="Table Reservations" />
          <h2
            className="font-display font-semibold text-[#FFFFFF] mt-5 leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            Reserve Your Evening
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#F1E8D8]/72">
            Reserve a table near the open wood-fire hearth or inside our smoked-walnut dining room.
          </p>
        </div>

        <div className="gold-frame bg-wood-panel p-6 sm:p-10 lg:p-12 reveal-up">
          {confirmation ? (
            <div data-testid="reservation-confirmation" className="text-center py-6 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full border border-[#DFBD7C] bg-[#C9A15B]/15 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-[#DFBD7C]" strokeWidth={1.6} />
              </div>
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C9A15B]">
                Demo Reservation Confirmed
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#FFFFFF] mt-2">
                We look forward to hosting you, {confirmation.fullName}.
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#F1E8D8]/72">
                Please note: this booking form runs in demonstration mode without a live server
                connection. No real table has been reserved yet.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 px-4 border-y border-[#C9A15B]/25 text-left sm:text-center">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#C9A15B]">Ref Code</p>
                  <p className="mt-1 font-semibold text-[#FFFFFF] tabular-nums">
                    {confirmation.referenceCode}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#C9A15B]">Date</p>
                  <p className="mt-1 font-semibold text-[#FFFFFF] tabular-nums">
                    {confirmation.date}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#C9A15B]">Time</p>
                  <p className="mt-1 font-semibold text-[#FFFFFF] tabular-nums">
                    {confirmation.time}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#C9A15B]">Guests</p>
                  <p className="mt-1 font-semibold text-[#FFFFFF] tabular-nums">
                    {confirmation.guests}
                  </p>
                </div>
              </div>

              {confirmation.specialRequests.trim() && (
                <p className="mt-4 text-[13.5px] text-[#F1E8D8]/72">
                  Special note: &ldquo;{confirmation.specialRequests.trim()}&rdquo;
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setValues({
                    fullName: '',
                    phone: '',
                    date: '',
                    time: '19:30',
                    guests: '2',
                    specialRequests: '',
                  });
                }}
                className="mt-8 btn-gold-outline px-7 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase cursor-pointer"
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="res-full-name"
                    className="block text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#C9A15B] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="res-full-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="e.g. Elena Morozova"
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputBaseClass(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-[12.5px] text-[#F09A7B]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#C9A15B] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+1 (555) 204-8890"
                    aria-invalid={Boolean(errors.phone)}
                    className={inputBaseClass(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-[12.5px] text-[#F09A7B]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label
                    htmlFor="res-date"
                    className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#C9A15B] mb-2"
                  >
                    <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Date *</span>
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={todayIso}
                    value={values.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    className={inputBaseClass(Boolean(errors.date))}
                  />
                  {errors.date && (
                    <p role="alert" className="mt-1.5 text-[12.5px] text-[#F09A7B]">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#C9A15B] mb-2"
                  >
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Time *</span>
                  </label>
                  <select
                    id="res-time"
                    value={values.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    aria-invalid={Boolean(errors.time)}
                    className={inputBaseClass(Boolean(errors.time))}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot} className="bg-[#0A0908] text-[#FFFFFF]">
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <p role="alert" className="mt-1.5 text-[12.5px] text-[#F09A7B]">
                      {errors.time}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#C9A15B] mb-2"
                  >
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Number of Guests *</span>
                  </label>
                  <input
                    id="res-guests"
                    type="number"
                    min={1}
                    max={20}
                    value={values.guests}
                    onChange={(e) => handleChange('guests', e.target.value)}
                    aria-invalid={Boolean(errors.guests)}
                    className={`${inputBaseClass(Boolean(errors.guests))} tabular-nums`}
                  />
                  {errors.guests && (
                    <p role="alert" className="mt-1.5 text-[12.5px] text-[#F09A7B]">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-requests"
                  className="block text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#C9A15B] mb-2"
                >
                  Special Requests
                </label>
                <textarea
                  id="res-requests"
                  rows={3}
                  value={values.specialRequests}
                  onChange={(e) => handleChange('specialRequests', e.target.value)}
                  placeholder="Allergies, seating preference, or celebration notes (optional)"
                  className={inputBaseClass(false)}
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[12.5px] text-[#F1E8D8]/58">
                  Demonstration mode — submissions validate locally and display a preview receipt.
                </p>
                <button
                  type="submit"
                  className="btn-gold-primary px-9 py-3.5 text-[12px] font-bold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD7C]"
                >
                  Book Your Table
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
