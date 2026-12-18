import type { ReactElement } from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { routes } from "../../../app/routes";
import { theme } from "../../../theme/theme"; 
import { HomePage } from "./HomePage";

function renderWithRouterTheme(ui: ReactElement) {
  return render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>{ui}</ThemeProvider>
    </MemoryRouter>
  );
}

describe(`${HomePage.name}`, () => {
  it("deve renderizar o título, a descrição e os links das rotas secundárias", () => {
    renderWithRouterTheme(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Libera Aí" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Simule, solicite e acompanhe seu crédito em um só lugar.")
    ).toBeInTheDocument();

    const expectedRoutes = routes.filter((r) => r.path !== "/");
    for (const route of expectedRoutes) {
      const link = screen.getByRole("link", { name: route.label });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", route.path);
    }
  });
});