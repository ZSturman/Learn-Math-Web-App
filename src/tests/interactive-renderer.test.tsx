import { fireEvent, render, screen } from "@testing-library/react";

import { InteractiveBlockRenderer } from "@/components/interactive/InteractiveBlockRenderer";

describe("InteractiveBlockRenderer", () => {
  it("updates the function machine output when controls change", () => {
    render(<InteractiveBlockRenderer interactiveId="function-machine" />);

    fireEvent.change(screen.getByLabelText(/choose a rule/i), {
      target: { value: "half-plus-three" },
    });
    fireEvent.change(screen.getByLabelText(/input/i), {
      target: { value: "8" },
    });

    expect(screen.getByText("7")).toBeInTheDocument();
  });
});
