import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { SimulationPage } from "./SimulationPage";

describe(`${SimulationPage.name}`, () => {
  it("deve renderizar o título da tela de simulação", () => {
    renderWithTheme(<SimulationPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Simulação" })
    ).toBeInTheDocument();
  });
});