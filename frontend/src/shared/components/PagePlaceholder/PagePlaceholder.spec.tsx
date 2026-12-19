import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { PagePlaceholder } from "./PagePlaceholder";

describe(`${PagePlaceholder.name}`, () => {
  it("deve renderizar o título recebido como heading e a mensagem padrão", () => {
    renderWithTheme(<PagePlaceholder title="Simulação de Crédito" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Simulação de Crédito" })
    ).toBeInTheDocument();
    expect(screen.getByText("Página em construção.")).toBeInTheDocument();
  });
});