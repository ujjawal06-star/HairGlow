import { Router } from "express";
import {
  productCreate,
  productDeleteAll,
  productDeleteOne,
  productGetAll,
  productGetOne,
  productUpdate,
} from "../controllers/data.controller.js";
import {
  cancelMyAppointment,
  createAppointment,
  deleteAppointment,
  getAllAppointments,
  getBookedSlots,
  getMyAppointments,
  updateAppointmentStatus,
} from "../controllers/appoint.controller.js";

const adminRoute = Router();

// Pricing / Service packages CRUD
adminRoute.post("/product-create", productCreate);
adminRoute.get("/product-get-one", productGetOne);
adminRoute.get("/product-get-all", productGetAll);
adminRoute.delete("/product-delete-one", productDeleteOne);
adminRoute.delete("/product-delete-all", productDeleteAll);
adminRoute.put("/product-update", productUpdate);

// Appointments (public booking + slot check + user lookup/cancel + admin management)
adminRoute.post("/appoint", createAppointment);
adminRoute.get("/appoint/slots", getBookedSlots);
adminRoute.get("/appoint/my", getMyAppointments);
adminRoute.patch("/appoint/:id/cancel", cancelMyAppointment);
adminRoute.get("/appoint-get-all", getAllAppointments);
adminRoute.patch("/appoint/:id/status", updateAppointmentStatus);
adminRoute.delete("/appoint/:id", deleteAppointment);

export default adminRoute;
