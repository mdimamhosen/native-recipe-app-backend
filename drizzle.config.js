import { ENV } from "./src/config/env.js";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default {
  schema: "./src/db/schema.js",
  out: "./src/db/migrations",  
  dialect: "postgresql",     
  dbCredentials: {
        url: ENV.DATABASE_URL,
    },
};
