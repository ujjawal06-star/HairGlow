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
import {
  adminLogin,
  getAdminMe,
  requireAdmin,
} from "../middleware/auth.middleware.js";

const adminRoute = Router();

// Admin authentication
adminRoute.post("/login", adminLogin);
adminRoute.get("/me", requireAdmin, getAdminMe);

// Public pricing reads
adminRoute.get("/product-get-one", productGetOne);
adminRoute.get("/product-get-all", productGetAll);

// Protected pricing management (admin only)
adminRoute.post("/product-create", requireAdmin, productCreate);
adminRoute.put("/product-update", requireAdmin, productUpdate);
adminRoute.delete("/product-delete-one", requireAdmin, productDeleteOne);
adminRoute.delete("/product-delete-all", requireAdmin, productDeleteAll);

// Public customer appointment endpoints
adminRoute.post("/appoint", createAppointment);
adminRoute.get("/appoint/slots", getBookedSlots);
adminRoute.get("/appoint/my", getMyAppointments);
adminRoute.patch("/appoint/:id/cancel", cancelMyAppointment);

// Protected staff/owner appointment management (admin only)
adminRoute.get("/appoint-get-all", requireAdmin, getAllAppointments);
adminRoute.patch("/appoint/:id/status", requireAdmin, updateAppointmentStatus);
adminRoute.delete("/appoint/:id", requireAdmin, deleteAppointment);

export default adminRoute;
