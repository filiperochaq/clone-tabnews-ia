import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra 'Em Construção' no título principal", async () => {
    const response = await fetch(`${baseUrl}/`);
    expect(response.status).toBe(200);

    const html = await response.text();
    // Verifica o <h1>, e não o HTML todo: o <title> também contém o texto.
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("GET em rota inexistente", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);
    expect(response.status).toBe(404);
  });
});
