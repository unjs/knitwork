import { expect, describe, it } from "vitest";
import { genString } from "../src";
import { genTestTitle } from "./_utils";

const genStringTests = [
  [`foo`, `"foo"`, `'foo'`],
  [`foo\nbar`, `"foo\\nbar"`, `'foo\\nbar'`],
  [`foo'bar`, `"foo'bar"`, `'foo\\'bar'`],
  [`foo"bar`, `"foo\\"bar"`, `'foo"bar'`],
  [`foo\\bar`, `"foo\\\\bar"`, `'foo\\\\bar'`],
  [`foo\tbar`, `"foo\\tbar"`, `'foo\\tbar'`],
  [`foo'"bar`, `"foo'\\"bar"`, `'foo\\'"bar'`],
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

describe("genString round-trip", () => {
  const inputs = [
    "foo",
    "foo\nbar",
    "foo\rbar",
    "foo\tbar",
    "foo\\bar",
    "foo'bar",
    'foo"bar',
    "foo'\"\\bar",
    "foo\u0001bar",
    "foo\u2028bar",
    "foo\u2029bar",
  ];
  for (const input of inputs) {
    it(genTestTitle(input), () => {
      expect(eval(genString(input))).to.equal(input);
      expect(eval(genString(input, { singleQuotes: true }))).to.equal(input);
    });
  }
});
