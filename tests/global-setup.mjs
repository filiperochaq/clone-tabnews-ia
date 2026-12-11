import { spawn } from "node:child_process";

const PORT = process.env.TEST_PORT ?? "3100";
const BASE_URL = `http://localhost:${PORT}`;
const READY_TIMEOUT_MS = 30_000;

async function waitForServer(url, server) {
  const deadline = Date.now() + READY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`O servidor não respondeu em ${READY_TIMEOUT_MS}ms`);
}

// Sobe o servidor de produção (`next start`) a partir do build já gerado
// e o desliga quando todos os testes terminam.
export default async function setup({ provide }) {
  const server = spawn("npx", ["next", "start", "-p", PORT], {
    stdio: ["ignore", "inherit", "inherit"],
    detached: true,
  });

  const stop = () => {
    if (server.exitCode === null) {
      try {
        // Mata o grupo de processos inteiro (npx + next).
        process.kill(-server.pid, "SIGTERM");
      } catch {
        // Processo já encerrado.
      }
    }
  };

  try {
    await waitForServer(BASE_URL, server);
  } catch (error) {
    stop();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return stop;
}
