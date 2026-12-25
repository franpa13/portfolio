import test from "node:test";
import assert from "node:assert/strict";
import { buildContactMessage, whatsappLink } from "../app/lib/contact.ts";

const base = { name: "Ana", email: "ana@pyme.com", company: "Pyme SRL", phone: "388 123", need: "Sistema de gestión", message: "Hola\nqué tal" };

test("el mensaje incluye empresa, teléfono, necesidad y texto", () => {
  const out = buildContactMessage(base);
  for (const v of ["Empresa: Pyme SRL", "Teléfono: 388 123", "Necesita: Sistema de gestión", "Hola\nqué tal"]) assert.ok(out.includes(v), v);
});

test("omite el teléfono vacío", () => {
  assert.ok(!buildContactMessage({ ...base, phone: "  " }).includes("Teléfono"));
});

test("el enlace de WhatsApp codifica tildes, saltos y símbolos", () => {
  const url = new URL(whatsappLink("Gestión & más\n¿Sí?"));
  assert.equal(url.origin + url.pathname, "https://wa.me/5493883330889");
  assert.equal(url.searchParams.get("text"), "Gestión & más\n¿Sí?");
});
