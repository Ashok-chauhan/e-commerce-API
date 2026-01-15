import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";

import routes from "./routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(compression());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 300,
    })
);

app.use("/api/v1", routes);

app.use(errorHandler);

export default app;