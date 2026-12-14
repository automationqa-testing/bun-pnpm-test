import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide, isEven, clamp } from "./math";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });
  it("adds negative numbers", () => {
    expect(add(-1, -2)).toBe(-3);
  });
  it("adds zero", () => {
    expect(add(5, 0)).toBe(5);
  });
});

describe("subtract", () => {
  it("subtracts two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });
  it("returns negative when b > a", () => {
    expect(subtract(2, 5)).toBe(-3);
  });
});

describe("multiply", () => {
  it("multiplies two numbers", () => {
    expect(multiply(4, 3)).toBe(12);
  });
  it("multiply by zero returns zero", () => {
    expect(multiply(5, 0)).toBe(0);
  });
});

describe("divide", () => {
  it("divides two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });
  it("throws on division by zero", () => {
    expect(() => divide(5, 0)).toThrow("Division by zero is not allowed");
  });
});

describe("isEven", () => {
  it("returns true for even numbers", () => {
    expect(isEven(4)).toBe(true);
  });
  it("returns false for odd numbers", () => {
    expect(isEven(3)).toBe(false);
  });
});

describe("clamp", () => {
  it("clamps to min", () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });
  it("clamps to max", () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });
  it("returns value when within range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });
  it("throws when min > max", () => {
    expect(() => clamp(5, 10, 0)).toThrow();
  });
});
