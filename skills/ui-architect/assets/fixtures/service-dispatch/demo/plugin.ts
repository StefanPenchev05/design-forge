import { randomUUID } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin } from "vite";
import { createDesk } from "./service.ts";

async function readJson(request: IncomingMessage): Promise<unknown> {
  let body = "";
  request.setEncoding("utf8");
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 8192) throw new Error("Run request is too large.");
  }
  return JSON.parse(body);
}

export function depotDemo(): Plugin {
  const sessions = new Map<string, { desk: ReturnType<typeof createDesk>; lastUse: number }>();
  async function handle(request: IncomingMessage, response: ServerResponse, next: () => void) {
    const path = request.url?.split("?")[0];
    if (path !== "/demo/board" && path !== "/demo/runs") return next();
    const now = Date.now();
    for (const [id, session] of sessions) if (now - session.lastUse > 3600_000) sessions.delete(id);
    const cookie = (request.headers.cookie ?? "").split(/;\s*/).find(pair => pair.startsWith("yard="))?.slice(5);
    let session = cookie ? sessions.get(cookie) : undefined;
    function send(status: number, data: unknown) {
      response.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      response.end(JSON.stringify(data));
    }
    if (path === "/demo/board" && request.method === "GET") {
      if (!session) {
        const id = randomUUID();
        session = { desk: createDesk(), lastUse: now };
        sessions.set(id, session);
        response.setHeader("Set-Cookie", `yard=${id}; HttpOnly; SameSite=Strict; Path=/demo`);
      }
      session.lastUse = now;
      return send(200, session.desk.read());
    }
    if (path === "/demo/runs" && request.method === "POST") {
      if (!session) return send(409, { message: "The demonstration session ended. Review the refreshed queue." });
      session.lastUse = now;
      try {
        const result = session.desk.submit(await readJson(request));
        return send(result.status, result.data);
      } catch {
        return send(400, { message: "The service could not read this run request." });
      }
    }
    return send(405, { message: "Unsupported operation." });
  }
  return {
    name: "local-depot-service",
    configureServer(server) { server.middlewares.use(handle); },
    configurePreviewServer(server) { server.middlewares.use(handle); },
  };
}
