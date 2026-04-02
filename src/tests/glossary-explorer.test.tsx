import { fireEvent, render, screen } from "@testing-library/react";

import { GlossaryExplorer } from "@/components/glossary/GlossaryExplorer";
import { getGlossaryTerms } from "@/lib/content";

describe("GlossaryExplorer", () => {
  it("filters glossary cards by search query", () => {
    render(<GlossaryExplorer terms={getGlossaryTerms()} />);

    fireEvent.change(screen.getByLabelText(/search the glossary/i), {
      target: { value: "gradient" },
    });

    expect(screen.getByRole("heading", { name: "Gradient" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Matrix" })).not.toBeInTheDocument();
  });
});
