"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const services = [
  "Signature Fade",
  "Classic Cut",
  "Beard Sculpt",
  "Straight Razor Shave",
  "Cut + Beard Combo",
  "Kids Cut",
];

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

export const BookingAppointment = (): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeModal = (): void => {
    setIsOpen(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    closeModal();
  };

  const modal =
    mounted &&
    createPortal(
      <>
        <button
          type="button"
          className={`booking-modal-backdrop${isOpen ? " open" : ""}`}
          aria-label="Close booking form"
          tabIndex={isOpen ? 0 : -1}
          onClick={closeModal}
        />

        <div
          id="bookingModal"
          className={`booking-modal${isOpen ? " open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bookingModalTitle"
          aria-hidden={!isOpen}
        >
          <div className="booking-modal-inner">
            <button
              type="button"
              className="booking-modal-close"
              aria-label="Close booking form"
              onClick={closeModal}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>

            <p className="booking-modal-eyebrow">Book Your Visit</p>
            <h3 id="bookingModalTitle" className="booking-modal-title">
              Reserve Your Seat
            </h3>

            <form className="booking-modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="bookingName">Full Name</label>
                <input
                  id="bookingName"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="bookingPhone">Phone Number</label>
                <input
                  id="bookingPhone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 000-0000"
                  required
                  autoComplete="tel"
                />
              </div>

              <div className="form-group">
                <label htmlFor="bookingService">Service</label>
                <select
                  id="bookingService"
                  name="service"
                  defaultValue="Signature Fade"
                  required
                >
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="bookingDate">Date</label>
                  <input id="bookingDate" name="date" type="date" required />
                </div>

                <div className="form-group">
                  <label htmlFor="bookingTime">Time</label>
                  <select
                    id="bookingTime"
                    name="time"
                    defaultValue="9:00 AM"
                    required
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-book">
                Request Appointment
              </button>
            </form>
          </div>
        </div>
      </>,
      document.body,
    );

  return (
    <>
      <div className="booking-action reveal reveal-d3">
        <p className="booking-action-eyebrow">Appointments</p>
        <p className="booking-action-copy">
          Reserve your chair in seconds. We&apos;ll confirm your visit within the
          hour.
        </p>
        <button
          type="button"
          className="btn-book btn-book-cta"
          onClick={() => setIsOpen(true)}
          aria-haspopup="dialog"
          aria-controls="bookingModal"
        >
          Book an Appointment
        </button>
      </div>

      {modal}
    </>
  );
};
