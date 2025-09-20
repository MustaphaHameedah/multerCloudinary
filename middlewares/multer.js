const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },

  fileName: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file format, only Iamge allowed"));
  }
};

const limits = {
  fileSize: 1024 * 1024 * 1,
};
const upload = multer({
  storage,
  fileFilter,
  limits,
});

module.exports = upload;
