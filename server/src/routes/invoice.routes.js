import { Router } from "express";
import {
  createInvoice,
  listInvoices,
  getInvoice,
  updateInvoice,
  updateStatus,
  deleteInvoice,
} from "../controllers/invoice.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { doubleCsrfProtection } from "../middleware/csrf.js";
import { validate } from "../middleware/validate.js";
import { invoiceSchema, statusSchema } from "../validators/invoice.validator.js";

const router = Router();

router.use(requireAuth);
router.use(doubleCsrfProtection); // GET requests are skipped automatically

router.get("/", listInvoices);
router.post("/", validate(invoiceSchema), createInvoice);
router.get("/:id", getInvoice);
router.put("/:id", validate(invoiceSchema), updateInvoice);
router.patch("/:id/status", validate(statusSchema), updateStatus);
router.delete("/:id", deleteInvoice);

export default router;