import { expect, describe, it } from "vitest";
import { genString } from "../src";
import { genTestTitle } from "./_utils";

const genStringTests = [
  [`foo`, `"foo"`, `'foo'`],
  [`foo\nbar`, `"foo\\nbar"`, `'foo\\nbar'`],
  [`foo'bar`, `"foo'bar"`, `'foo\\'bar'`],
  [`foo"bar`, `"foo\\"bar"`, `'foo\\"bar'`],
];

describe("genString", () => {
  for (const [input, output] of genStringTests) {
    it(genTestTitle(input), () => {
      expect(genString(input)).to.equal(output);
    });
  }
});

describe("genString (singleQuotes: true)", () => {
  for (const [input, _, output] of genStringTests) {
    it(genTestTitle(input), () => {
      expect(genString(input, { singleQuotes: true })).to.equal(output);
    });
  }
});

describe("genString round trips", () => {
  const inputs = [
    "a\nb",
    "a\rb",
    "a\tb",
    "a\\b",
    'a"b',
    "a'b",
    "a\\'b",
    'a\\"b',
    "\u0000",
    "\u2028",
    "\u2029",
    "\uD800",
    "🌱",
  ];
  for (const input of inputs) {
    it(genTestTitle(JSON.stringify(input)), () => {
      const literal = genString(input, { singleQuotes: true });
      expect(Function(`return ${literal}`)()).to.equal(input);
    });
  }
});
