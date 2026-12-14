import { describe, it, expect } from "vitest";
import { greet, capitalize, truncate, isPalindrome, countWords } from "./string-utils";

describe("greet", () => {
  it("greets with name", () => {
    expect(greet("Alice")).toBe("Hello, Alice!");
  });
});

describe("capitalize", () => {
  it("capitalizes first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
  });
  it("lowercases the rest", () => {
    expect(capitalize("hELLO")).toBe("Hello");
  });
  it("handles empty string", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("truncate", () => {
  it("truncates long strings", () => {
    expect(truncate("Hello World", 8)).toBe("Hello...");
  });
  it("does not truncate short strings", () => {
    expect(truncate("Hi", 10)).toBe("Hi");
  });
});

describe("isPalindrome", () => {
  it("detects palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });
  it("ignores spaces and case", () => {
    expect(isPalindrome("A man a plan a canal Panama")).toBe(true);
  });
  it("returns false for non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });
});

describe("countWords", () => {
  it("counts words correctly", () => {
    expect(countWords("hello world")).toBe(2);
  });
  it("handles extra spaces", () => {
    expect(countWords("  hello   world  ")).toBe(2);
  });
  it("returns 0 for empty string", () => {
    expect(countWords("")).toBe(0);
  });
});
