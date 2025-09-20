const upload = require("../middlewares/multer");
const router = require("express").Router();

const {
  addProduct,
  getAll,
  getOneProduct,
  updateProd,
} = require("../controller/productController");

router.post("/createProd", upload.array("image"), addProduct);
router.get("/getProds", getAll);
router.get("/getAProd/:prodId", getOneProduct);
router.put("/updateProd/:prodId", updateProd);

module.exports = router;
