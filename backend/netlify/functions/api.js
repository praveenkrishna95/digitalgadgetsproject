import serverless from "serverless-http";

import app from "../../src/app.js";
import { connectDatabase } from "../../src/config/db.js";

let expressHandler;

const getExpressHandler = async () => {
  if (!expressHandler) {
    await connectDatabase();
    expressHandler = serverless(app);
  }

  return expressHandler;
};

const normalizeEventPath = (event) => {
  if (!event.path?.startsWith("/.netlify/functions/api")) {
    return event;
  }

  const suffix = event.path.replace("/.netlify/functions/api", "");

  return {
    ...event,
    path: `/api${suffix || ""}`
  };
};

export const handler = async (event, context) => {
  const handler = await getExpressHandler();

  return handler(normalizeEventPath(event), context);
};
