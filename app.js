import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRoute from "./modules/v1/user/route/userRoute.js";
import middleware from "./middleware/headerValidator.js";
import "./models/sync.js";

const app = express();
app.use(cors({ origin: "*" }));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(middleware.extractHeaderLanguage);
// app.use(middleware.validateHeaderApiKey);
app.use(middleware.validateHeaderToken);

app.use("/api/v1/user/", userRoute);

try {
  app.listen(process.env.PORT || 9090);
  console.log("Server running on PORT:", process.env.PORT || 9090);
} catch (err) {
  console.log("Failed to connect", err);
}