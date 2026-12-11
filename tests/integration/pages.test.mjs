import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra 'Em Construção'", async () => {
    const response = await fetch(`${baseUrl}/`);
    expect(response.status).toBe(200);

    const html = await response.text();
    expect(html).toContain("Em Construção");
  });
});

describe("GET em rota inexistente", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);
    expect(response.status).toBe(404);
  });
});
