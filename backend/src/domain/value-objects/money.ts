export class Money {
  private constructor(private readonly amountInCents: bigint) {}

  static fromCents(amountInCents: bigint): Money {
    return new Money(amountInCents);
  }

  static fromDecimalString(amount: string): Money {
    if (!/^-?\d+(?:\.\d{1,2})?$/.test(amount)) {
      throw new Error(
        "O valor monetário deve ser uma string decimal com até duas casas.",
      );
    }

    const isNegative = amount.startsWith("-");
    const [whole, fraction = ""] = amount.replace("-", "").split(".");
    const cents = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, "0"));

    return new Money(isNegative ? -cents : cents);
  }

  add(other: Money): Money {
    return new Money(this.amountInCents + other.amountInCents);
  }

  subtract(other: Money): Money {
    return new Money(this.amountInCents - other.amountInCents);
  }

  toCents(): bigint {
    return this.amountInCents;
  }

  toDecimalString(): string {
    const absoluteAmount =
      this.amountInCents < 0n ? -this.amountInCents : this.amountInCents;
    const sign = this.amountInCents < 0n ? "-" : "";
    const whole = absoluteAmount / 100n;
    const fraction = (absoluteAmount % 100n).toString().padStart(2, "0");

    return `${sign}${whole}.${fraction}`;
  }
}
