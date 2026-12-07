import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import loggerMiddleware from "./middleware/logger";
import { authRouter } from "./modules/auth/auth.route";
import { profileRouter } from "./modules/profile/profile.route";
import { userRoute } from "./modules/users/user.route";
const app: Application = express();

//* Builtin middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
// * Custom middleware
app.use(loggerMiddleware);

// * User route
app.use("/api/v1/users", userRoute);
app.use("/api/v1/profile", profileRouter);
app.use("/api/v1/auth", authRouter);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});

export default app;
