import chalk from "chalk";
import { STATUS_CODES } from "../constants.js";

const errorHandler = (err, req, res, next) => {
  console.log(chalk.whiteBright("Request comes in Error Middleware"));

  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode);

  let title = STATUS_CODES[statusCode] || "Error";

  res.json({
    title,
    message: err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default errorHandler;
