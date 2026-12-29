import crypto from "crypto";
import mongoose from "mongoose";
import { Appointment } from "../models/appoint.model.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_STATUSES = ["pending", "confirmed", "cancelled", "completed"];

const generateBookingCode = () =>
  `HG-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

const getTodayDateString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const sanitizeAppointmentForUser = (doc) => ({
  _id: doc._id,
  bookingCode: doc.bookingCode,
  name: doc.name,
  service: doc.service,
  stylist: doc.stylist || "Any Available Stylist",
  date: doc.date,
  time: doc.time,
  status: doc.status,
  message: doc.message,
  createdAt: doc.createdAt,
});

const createAppointment = async (req, res) => {
  try {
    const name = (req.body?.name || "").trim();
    const email = (req.body?.email || "").trim().toLowerCase();
    const date = (req.body?.date || "").trim();
    const time = (req.body?.time || "").trim();
    const service = (req.body?.service || "").trim();
    const stylist = (req.body?.stylist || "Any Available Stylist").trim() || "Any Available Stylist";
    const phone = (req.body?.phone || "").trim();
    const message = (req.body?.message || "").trim();

    if (!name || !email || !date || !time || !service || !phone) {
      return res.status(400).json({
        status: false,
        message: "Please fill in all required fields (name, email, phone, service, date, and time).",
        data: null,
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Please enter a valid email address.",
        data: null,
      });
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      return res.status(400).json({
        status: false,
        message: "Please enter a valid phone number (7 to 15 digits).",
        data: null,
      });
    }

    if (!DATE_REGEX.test(date)) {
      return res.status(400).json({
        status: false,
        message: "Please choose a valid appointment date.",
        data: null,
      });
    }

    if (date < getTodayDateString()) {
      return res.status(400).json({
        status: false,
        message: "Appointment date cannot be in the past.",
        data: null,
      });
    }

    const conflictFilter = {
      date,
      time,
      status: { $ne: "cancelled" },
    };
    if (stylist !== "Any Available Stylist") {
      conflictFilter.$or = [
        { stylist },
        { stylist: "Any Available Stylist" },
      ];
    }
    const existingBooking = await Appointment.findOne(conflictFilter);

    if (existingBooking) {
      const targetLabel =
        stylist !== "Any Available Stylist" ? ` with ${stylist}` : "";
      return res.status(409).json({
        status: false,
        message: `The ${time} slot on ${date}${targetLabel} is already booked. Please select another time slot.`,
        data: null,
      });
    }

    let bookingCode = generateBookingCode();
    // Avoid rare collisions
    while (await Appointment.exists({ bookingCode })) {
      bookingCode = generateBookingCode();
    }

    const appointment = await Appointment.create({
      name,
      email,
      date,
      time,
      service,
      stylist,
      phone,
      message,
      status: "pending",
      bookingCode,
    });

    return res.status(201).json({
      status: true,
      message: `Appointment booked! Your reference code is ${appointment.bookingCode}.`,
      data: sanitizeAppointmentForUser(appointment),
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Failed to save appointment.",
      error: err.message,
      data: null,
    });
  }
};

const getBookedSlots = async (req, res) => {
  try {
    const date = (req.query?.date || "").trim();
    const stylist = (req.query?.stylist || "").trim();
    if (!DATE_REGEX.test(date)) {
      return res.status(400).json({
        status: false,
        message: "Please provide a valid date query parameter (YYYY-MM-DD).",
        data: { date, bookedSlots: [] },
      });
    }

    const filter = { date, status: { $ne: "cancelled" } };
    if (stylist && stylist !== "Any Available Stylist") {
      filter.$or = [{ stylist }, { stylist: "Any Available Stylist" }];
    }

    const bookings = await Appointment.find(filter, { time: 1, _id: 0 }).lean();

    const bookedSlots = Array.from(new Set(bookings.map((b) => b.time)));

    return res.status(200).json({
      status: true,
      message: "Booked slots fetched successfully.",
      data: { date, stylist: stylist || "Any Available Stylist", bookedSlots },
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Failed to fetch booked slots.",
      error: err.message,
      data: { bookedSlots: [] },
    });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const rawQuery = (req.query?.query || req.query?.email || req.query?.phone || "").trim();
    if (!rawQuery) {
      return res.status(400).json({
        status: false,
        message: "Please enter your email address, phone number, or booking code.",
        data: [],
      });
    }

    let filter;
    if (EMAIL_REGEX.test(rawQuery)) {
      filter = { email: rawQuery.toLowerCase() };
    } else if (/^HG-[A-Z0-9]{6}$/i.test(rawQuery)) {
      filter = { bookingCode: rawQuery.toUpperCase() };
    } else {
      const normalized = rawQuery.replace(/\s+/g, "");
      filter = {
        $or: [
          { phone: rawQuery },
          { phone: normalized },
        ],
      };
    }

    const appointments = await Appointment.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      status: true,
      message:
        appointments.length > 0
          ? "Appointments found."
          : "No appointments matched your search.",
      data: appointments.map(sanitizeAppointmentForUser),
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Failed to look up appointments.",
      error: err.message,
      data: [],
    });
  }
};

const cancelMyAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = (req.body?.contact || req.body?.email || req.body?.phone || "")
      .trim()
      .toLowerCase();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid appointment ID.",
        data: null,
      });
    }

    if (!contact) {
      return res.status(400).json({
        status: false,
        message: "Please verify with the email, phone, or booking code used for this booking.",
        data: null,
      });
    }

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({
        status: false,
        message: "Appointment not found.",
        data: null,
      });
    }

    const matchesContact =
      appointment.email.toLowerCase() === contact ||
      appointment.phone.replace(/\s+/g, "") === contact.replace(/\s+/g, "") ||
      appointment.bookingCode.toLowerCase() === contact;

    if (!matchesContact) {
      return res.status(403).json({
        status: false,
        message: "Verification failed. Please use the same email, phone, or booking code.",
        data: null,
      });
    }

    if (appointment.status === "cancelled") {
      return res.status(400).json({
        status: false,
        message: "This appointment is already cancelled.",
        data: sanitizeAppointmentForUser(appointment),
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    return res.status(200).json({
      status: true,
      message: "Appointment cancelled successfully.",
      data: sanitizeAppointmentForUser(appointment),
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Failed to cancel appointment.",
      error: err.message,
      data: null,
    });
  }
};

const getAllAppointments = async (req, res) => {
  try {
    const filter = {};
    if (req.query?.status && ALLOWED_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }
    if (req.query?.date && DATE_REGEX.test(req.query.date)) {
      filter.date = req.query.date;
    }
    if (req.query?.stylist && req.query.stylist.trim()) {
      filter.stylist = req.query.stylist.trim();
    }
    if (req.query?.search && req.query.search.trim()) {
      const escaped = req.query.search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { name: regex },
        { email: regex },
        { phone: regex },
        { bookingCode: regex },
        { service: regex },
        { stylist: regex },
      ];
    }

    const appointments = await Appointment.find(filter)
      .sort({ date: -1, time: 1, createdAt: -1 })
      .lean();

    const todayStr = getTodayDateString();
    const allForStats = await Appointment.find({}, { status: 1, date: 1, _id: 0 }).lean();
    const summary = {
      total: allForStats.length,
      today: allForStats.filter(
        (a) => a.date === todayStr && a.status !== "cancelled"
      ).length,
      pending: allForStats.filter((a) => a.status === "pending").length,
      confirmed: allForStats.filter((a) => a.status === "confirmed").length,
      completed: allForStats.filter((a) => a.status === "completed").length,
      cancelled: allForStats.filter((a) => a.status === "cancelled").length,
    };

    return res.status(200).json({
      status: true,
      message: "Appointments fetched successfully.",
      data: appointments,
      summary,
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Failed to fetch appointments.",
      error: err.message,
      data: [],
    });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const status = (req.body?.status || "").trim().toLowerCase();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid appointment ID.",
        data: null,
      });
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        status: false,
        message: `Invalid status. Allowed values: ${ALLOWED_STATUSES.join(", ")}.`,
        data: null,
      });
    }

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({
        status: false,
        message: "Appointment not found.",
        data: null,
      });
    }

    if (appointment.status === "cancelled" && status !== "cancelled") {
      const conflict = await Appointment.findOne({
        _id: { $ne: appointment._id },
        date: appointment.date,
        time: appointment.time,
        status: { $ne: "cancelled" },
      });
      if (conflict) {
        return res.status(409).json({
          status: false,
          message: `Cannot reactivate: ${appointment.time} on ${appointment.date} is now booked.`,
          data: null,
        });
      }
    }

    appointment.status = status;
    await appointment.save();

    return res.status(200).json({
      status: true,
      message: `Appointment status updated to ${status}.`,
      data: appointment,
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Failed to update appointment status.",
      error: err.message,
      data: null,
    });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid appointment ID.",
        data: null,
      });
    }

    const deleted = await Appointment.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        status: false,
        message: "Appointment not found.",
        data: null,
      });
    }

    return res.status(200).json({
      status: true,
      message: "Appointment deleted successfully.",
      data: deleted,
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Failed to delete appointment.",
      error: err.message,
      data: null,
    });
  }
};

export {
  createAppointment,
  getBookedSlots,
  getMyAppointments,
  cancelMyAppointment,
  getAllAppointments,
  updateAppointmentStatus,
  deleteAppointment,
};
