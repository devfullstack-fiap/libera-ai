import { Money } from "./money";

describe("Money", () => {
  it("representa e calcula valores em centavos inteiros", () => {
    const amount = Money.fromDecimalString("123.45");
    const sum = amount.add(Money.fromDecimalString("0.55"));

    expect(amount.toCents()).toBe(12345n);
    expect(sum.toDecimalString()).toBe("124.00");
    expect(sum.subtract(amount).toCents()).toBe(55n);
  });

  it("rejeita entradas que poderiam introduzir ponto flutuante", () => {
    expect(() => Money.fromDecimalString("1.234")).toThrow();
    expect(() => Money.fromDecimalString("1e3")).toThrow();
  });

  it("formata valores negativos sem converter para ponto flutuante", () => {
    expect(Money.fromDecimalString("-0.50").toDecimalString()).toBe("-0.50");
  });
});
