import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { RequestPage } from "./RequestPage";

describe(`${RequestPage.name}`, () => {
  it("deve renderizar o título da tela de solicitação", () => {
    renderWithTheme(<RequestPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Solicitação" })
    ).toBeInTheDocument();
  });
});