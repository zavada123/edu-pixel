import { Base64 } from "@/utils/Base64";
import { describe, expect, it } from "vitest";

const toDataUri = (text: string): string => {
  const bytes = new TextEncoder().encode(text);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join(
    ""
  );
  return "data:application/octet-stream;base64," + window.btoa(binary);
};

describe("Base64 utils", function () {
  it("reads a data-uri as UTF-8 text", function () {
    const text = '{"name":"Шар 1","description":"café"}';
    expect(Base64.toText(toDataUri(text))).toBe(text);
  });

  it("reads ASCII text without a data-uri prefix", function () {
    expect(Base64.toText(window.btoa("Base layer"))).toBe("Base layer");
  });
});
