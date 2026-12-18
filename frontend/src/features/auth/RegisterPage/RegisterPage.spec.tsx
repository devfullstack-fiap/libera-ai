import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { RegisterPage } from "./RegisterPage";

describe(`${RegisterPage.name}`, () => {
  it("deve renderizar o título  da tela de cadastro", () => {
    renderWithTheme(<RegisterPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Cadastro" })
    ).toBeInTheDocument();
  });
});