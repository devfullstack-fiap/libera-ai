import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { DashboardPage } from "./DashboardPage";

describe(`${DashboardPage.name}`, () => {
  it("deve renderizar o título  da tela de dashboard", () => {
    renderWithTheme(<DashboardPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Dashboard" })
    ).toBeInTheDocument();
  });
});