import { fireEvent, render, screen } from "@testing-library/react";

import { GentleCheck } from "@/components/interactive/GentleCheck";

describe("GentleCheck", () => {
  it("reveals supportive feedback after a choice is made", () => {
    render(<GentleCheck checkId="vector-sum-check" />);

    fireEvent.click(screen.getByRole("button", { name: /a diagonal move combining both directions/i }));

    expect(screen.getByText(/nice instinct/i)).toBeInTheDocument();
    expect(
      screen.getByText(/vector addition combines the moves into one resulting move/i),
    ).toBeInTheDocument();
  });
});
