import "dotenv/config";

export default {
  out: "./drizzle",
  schema: "./src/models/*.js",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
};
