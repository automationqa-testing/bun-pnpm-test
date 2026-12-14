import { strict as assert } from "assert";
import { add, subtract, multiply, divide, isEven, clamp } from "./math";

describe("add (mocha)", () => {
  it("adds two positive numbers", () => {
    assert.equal(add(2, 3), 5);
  });
  it("adds negative numbers", () => {
    assert.equal(add(-1, -2), -3);
  });
  it("adds zero", () => {
    assert.equal(add(5, 0), 5);
  });
});

describe("subtract (mocha)", () => {
  it("subtracts two numbers", () => {
    assert.equal(subtract(5, 3), 2);
  });
  it("returns negative when b > a", () => {
    assert.equal(subtract(2, 5), -3);
  });
});

describe("multiply (mocha)", () => {
  it("multiplies two numbers", () => {
    assert.equal(multiply(4, 3), 12);
  });
  it("multiply by zero returns zero", () => {
    assert.equal(multiply(5, 0), 0);
  });
});

describe("divide (mocha)", () => {
  it("divides two numbers", () => {
    assert.equal(divide(10, 2), 5);
  });
  it("throws on division by zero", () => {
    assert.throws(() => divide(5, 0), /Division by zero/);
  });
});

describe("isEven (mocha)", () => {
  it("returns true for even numbers", () => {
    assert.equal(isEven(4), true);
  });
  it("returns false for odd numbers", () => {
    assert.equal(isEven(3), false);
  });
});

describe("clamp (mocha)", () => {
  it("clamps to min", () => {
    assert.equal(clamp(-5, 0, 10), 0);
  });
  it("clamps to max", () => {
    assert.equal(clamp(15, 0, 10), 10);
  });
  it("returns value when within range", () => {
    assert.equal(clamp(5, 0, 10), 5);
  });
});
