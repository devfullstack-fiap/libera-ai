import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { AnalystPanelPage } from "./AnalystPanelPage";

describe(`${AnalystPanelPage.name}`, () => {
  it("deve renderizar o título da página do analista", () => {
    renderWithTheme(<AnalystPanelPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Painel do analista" })
    ).toBeInTheDocument();
  });
});