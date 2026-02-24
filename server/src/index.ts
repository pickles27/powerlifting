import express from "express";
import http from "http";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { resolvers } from "./resolvers";
import { pool } from "./db";
import { loadFilesSync } from "@graphql-tools/load-files";
import { mergeTypeDefs } from "@graphql-tools/merge";
import { join } from "path";

const typesArray = loadFilesSync(join(__dirname, "./schema/**/*.graphql"));
const typeDefs = mergeTypeDefs(typesArray);

const app = express();
const httpServer = http.createServer(app);
const apolloServer = new ApolloServer({ typeDefs, resolvers });

const serverReady = apolloServer.start().then(() => {
  const clientUrls = process.env.CLIENT_URLS
    ? process.env.CLIENT_URLS.split(",").map((url) => url.trim())
    : [];

  const allowedOrigins = [
    "http://localhost:5173",
    /\.vercel\.app$/,
    ...clientUrls,
  ].filter((origin): origin is string | RegExp => Boolean(origin));

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use(
    "/graphql",
    cors<cors.CorsRequest>({
      methods: ["GET", "OPTIONS", "POST"],
      origin: allowedOrigins,
    }),
    express.json(),
    expressMiddleware(apolloServer, {
      context: async () => ({ pool }),
    })
  );
});

if (!process.env.VERCEL) {
  serverReady
    .then(() => {
      const PORT = process.env.PORT || 8080;
      httpServer.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = async (req: any, res: any) => {
  await serverReady;
  return app(req, res);
};
