import express, { urlencoded } from"express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",// frintend url
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json({limit:"16kb"}))
app.use(urlencoded({
    extended:true,
    limit:"16kb"
}))//this is used to convet form submitted data into the javascript object which can easily acess.
app.use(express.static("public"))
app.use(cookieParser())

//routes import
import userRouter from "./routes/user.routes.js"
import myRoute from "./routes/video.routes.js"

//routes declaration
app.use("/api/v1/user", userRouter);
app.use("/api/v1/video", myRoute);

//https://localhost/api/v1/user/register
export default app; // when we used the  bracket that time we can export multiple app also import.;
