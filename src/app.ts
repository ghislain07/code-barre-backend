import express, { Request, Response, NextFunction } from "express";
require("dotenv").config();
const codeBarreController = require('./controllers/code-barre.controllers');

const app = express();

// IMPORTANT: CORS should be before the below line.
app.use(express.json());

// your own error handler
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
	/* ... */
});

app.listen(process.env.PORT, () => {
  console.log(`${process.env.APP_NAME} starts successfully on Port ${process.env.PORT}`);
});

app.get("/barre-code", codeBarreController.generateCodeBarre);