import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { LoginPage } from "./LoginPage"; 

describe(`${LoginPage.name}`, () => {
  it("deve renderizar o título da página de login", () => {
    renderWithTheme(<LoginPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Login" })
    ).toBeInTheDocument();
  });
});