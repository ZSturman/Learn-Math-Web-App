import { fireEvent, render, screen } from "@testing-library/react";

import { InteractiveBlockRenderer } from "@/components/interactive/InteractiveBlockRenderer";

describe("InteractiveBlockRenderer", () => {
  it('keeps scaled sums inside the diagram at allowed limits', () => {
    const {container} = render(<InteractiveBlockRenderer interactiveId="vector-operations" />);
    for (const [label,value] of [['Vector A x','5'],['Vector A y','5'],['Vector B x','5'],['Vector B y','5'],['Scale B','2']]) fireEvent.change(screen.getByLabelText(label), {target:{value}});
    const svg = container.querySelector('svg')!;
    const [, , width,height] = svg.getAttribute('viewBox')!.split(' ').map(Number);
    for (const line of svg.querySelectorAll('line')) {
      expect(Number(line.getAttribute('x2'))).toBeGreaterThan(0);
      expect(Number(line.getAttribute('x2'))).toBeLessThan(width);
      expect(Number(line.getAttribute('y2'))).toBeGreaterThan(0);
      expect(Number(line.getAttribute('y2'))).toBeLessThan(height);
    }
  });

  it('keeps transformed square vertices inside the matrix diagram', () => {
    const {container} = render(<InteractiveBlockRenderer interactiveId="matrix-transform" />);
    for (const label of ['Matrix a','Matrix b','Matrix c','Matrix d']) fireEvent.change(screen.getByLabelText(label), {target:{value:'2'}});
    const svg = container.querySelector('svg')!;
    const [, , width,height] = svg.getAttribute('viewBox')!.split(' ').map(Number);
    for (const path of svg.querySelectorAll('path')) {
      const coordinates = path.getAttribute('d')!.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
      for (let i=0;i<coordinates.length;i+=2) {
        expect(coordinates[i]).toBeGreaterThan(0); expect(coordinates[i]).toBeLessThan(width);
        expect(coordinates[i+1]).toBeGreaterThan(0); expect(coordinates[i+1]).toBeLessThan(height);
      }
    }
  });
  it("keeps a translated vector endpoint inside its diagram at allowed limits", () => {
    const { container } = render(<InteractiveBlockRenderer interactiveId="vector-playground" />);
    for (const [label, value] of [['Horizontal component','6'], ['Vertical component','6'], ['Arrow base x','4'], ['Arrow base y','4']]) {
      fireEvent.change(screen.getByLabelText(label), {target:{value}});
    }
    const svg = container.querySelector('svg')!;
    const [, , width, height] = svg.getAttribute('viewBox')!.split(' ').map(Number);
    for (const point of svg.querySelectorAll('circle')) {
      expect(Number(point.getAttribute('cx'))).toBeGreaterThan(0);
      expect(Number(point.getAttribute('cx'))).toBeLessThan(width);
      expect(Number(point.getAttribute('cy'))).toBeGreaterThan(0);
      expect(Number(point.getAttribute('cy'))).toBeLessThan(height);
    }
  });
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
