import * as fc from "fast-check";
import { add, subtract, multiply, isEven, clamp } from "./math";

describe("add - property tests", () => {
  it("is commutative", () => {
    fc.assert(
      fc.property(fc.integer(), fc.integer(), (a, b) => {
        return add(a, b) === add(b, a);
      })
    );
  });

  it("is associative", () => {
    fc.assert(
      fc.property(fc.integer(), fc.integer(), fc.integer(), (a, b, c) => {
        return add(add(a, b), c) === add(a, add(b, c));
      })
    );
  });

  it("adding zero is identity", () => {
    fc.assert(
      fc.property(fc.integer(), (a) => {
        return add(a, 0) === a;
      })
    );
  });
});

describe("subtract - property tests", () => {
  it("a - b = a + (-b)", () => {
    fc.assert(
      fc.property(fc.integer(), fc.integer(), (a, b) => {
        return subtract(a, b) === add(a, -b);
      })
    );
  });
});

describe("multiply - property tests", () => {
  it("is commutative", () => {
    fc.assert(
      fc.property(fc.integer(), fc.integer(), (a, b) => {
        return multiply(a, b) === multiply(b, a);
      })
    );
  });

  it("multiplying by zero gives zero", () => {
    fc.assert(
      fc.property(fc.integer(), (a) => {
        return multiply(a, 0) === 0;
      })
    );
  });
});

describe("isEven - property tests", () => {
  it("even numbers are divisible by 2", () => {
    fc.assert(
      fc.property(fc.integer(), (n) => {
        return isEven(n) === (n % 2 === 0);
      })
    );
  });
});

describe("clamp - property tests", () => {
  it("result is always within [min, max]", () => {
    fc.assert(
      fc.property(
        fc.integer({ min: -1000, max: 1000 }),
        fc.integer({ min: -1000, max: 0 }),
        fc.integer({ min: 0, max: 1000 }),
        (value, min, max) => {
          const result = clamp(value, min, max);
          return result >= min && result <= max;
        }
      )
    );
  });
});
