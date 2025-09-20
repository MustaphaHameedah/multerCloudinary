const express = require("express");
const {
  createUser,
  getAllUsers,
  getOne,
  deleteUser,
} = require("../controller/userController");
const upload = require("../middlewares/multer");

const router = express.Router();

router.post("/create", upload.single("image"), createUser);
router.get("/get", getAllUsers);
router.get("/get/:userId", getOne);
router.delete("/delete/:userId", deleteUser);

module.exports = router;
