import { describe, it } from "node:test";
import assert from "node:assert/strict";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

describe("CRM Validasyon Testleri", () => {
  it("geçerli e-postayı onaylar", () => {
    assert.equal(isValidEmail("test@ornek.com"), true);
  });

  it("hatalı e-postayı reddeder", () => {
    assert.equal(isValidEmail("gecersiz-mail"), false);
  });
});