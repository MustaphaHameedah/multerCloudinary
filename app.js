const express = require("express");
const app = express();
require("./config/database");
const userRouter = require("./routes/userRoute");
const productRoute = require("./routes/productRoute");
const PORT = 2005;

app.use(express.json());
app.use(userRouter);
app.use(productRoute);

app.listen(PORT, () => {
  console.log(`App is running on port: ${PORT}`);
});
