import { Schema, model } from "mongoose";

const appointmentSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    date: {
      type: String,
      required: [true, "Appointment date is required"],
      trim: true,
    },
    time: {
      type: String,
      required: [true, "Appointment time slot is required"],
      trim: true,
    },
    service: {
      type: String,
      required: [true, "Please select a service"],
      trim: true,
    },
    stylist: {
      type: String,
      default: "Any Available Stylist",
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    message: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
    bookingCode: {
      type: String,
      unique: true,
      required: true,
    },
  },
  { timestamps: true }
);

appointmentSchema.index({ date: 1, time: 1, stylist: 1 });

const Appointment = model("Appointment", appointmentSchema);
export { Appointment };
