import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { TrackingPage } from "./TrackingPage";

describe(`${TrackingPage.name}`, () => {
  it("deve renderizar o título da tela de acompanhamento", () => {
    renderWithTheme(<TrackingPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Acompanhamento" })
    ).toBeInTheDocument();
  });
});