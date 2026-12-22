import { test, expect } from "@playwright/test";

test("GET /products returns status 200", async ({ request }) => {
  const res = await request.get("/products");
  expect(res.status()).toBe(200);
});

test("GET /products returns JSON", async ({ request }) => {
  const res = await request.get("/products");
  expect(res.headers()["content-type"]).toContain("application/json");
});

test("GET /products returns a non-empty array", async ({ request }) => {
  const res = await request.get("/products");
  const body = await res.json();

  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
});

test("First product has a name and a price", async ({ request }) => {
  const res = await request.get("/products");
  const body = await res.json();
  const firstProduct = body.data[0];

  expect(firstProduct).toHaveProperty("name");
  expect(firstProduct).toHaveProperty("price");
});

test("GET /products/{id} returns the correct product", async ({ request }) => {
  const res = await request.get("/products");
  const body = await res.json();
  const firstProduct = body.data[0];

  const productRes = await request.get(`/products/${firstProduct.id}`);
  const product = await productRes.json();

  expect(productRes.status()).toBe(200);
  expect(product.name).toBe(firstProduct.name);
});

test("GET /products/does-not-exist returns status 404", async ({ request }) => {
  const res = await request.get("/products/does-not-exist");

  expect(res.status()).toBe(404);
});