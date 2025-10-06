const express = require("express");
const { body } = require("express-validator");
const auth = require("../middleware/auth");
const ctrl = require("../controllers/hotelController");
const router = express.Router();

router.get("/ping", (req, res) => res.json({ msg: "hotel route ok" }));

// public list/detail
router.get("/", ctrl.list);
router.get("/:id", ctrl.getOne);

// protected create/update/delete (simple protection for now)
router.post(
  "/",
  auth,
  [
    body("name").isString().isLength({ min: 2 }),
    body("location").isString().isLength({ min: 2 }),
    body("pricePerNight").isFloat({ min: 0 }),
    body("rooms").isInt({ min: 1 })
  ],
  ctrl.create
);

router.put(
  "/:id",
  auth,
  [
    body("name").optional().isString().isLength({ min: 2 }),
    body("location").optional().isString().isLength({ min: 2 }),
    body("pricePerNight").optional().isFloat({ min: 0 }),
    body("rooms").optional().isInt({ min: 1 })
  ],
  ctrl.update
);

router.delete("/:id", auth, ctrl.remove);

module.exports = router;
