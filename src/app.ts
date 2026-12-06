import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { profileRouter } from "./modules/profile/profile.route";
import { userRoute } from "./modules/users/user.route";
const app: Application = express();

// middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// * User route
app.use("/api/v1/users", userRoute);
app.use("/api/v1/profile", profileRouter);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});

export default app;
