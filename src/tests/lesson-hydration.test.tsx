import { act } from 'react';
import { hydrateRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { LessonStepper } from '@/components/lesson/LessonStepper';
import { getLesson } from '@/lib/content';
import { fireEvent, render, screen } from '@testing-library/react';
import { LessonPage } from '@/components/lesson/LessonPage';

describe('cold lesson deep-link hydration', () => {
  it('restores the hash step without server/client content mismatch', async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('matchMedia', () => ({matches:true,addEventListener:vi.fn(),removeEventListener:vi.fn()}));
    const blocks = getLesson('foundations', 'quantities-and-relationships')!.blocks;
    const view = <LessonStepper blocks={blocks} onFinish={vi.fn()} />;
    window.history.replaceState(null, '', '/');
    const container = document.createElement('div');
    container.innerHTML = renderToString(view);
    document.body.appendChild(container);
    window.history.replaceState(null, '', '/#step-3');
    const errors: unknown[] = [];
    let root!: Root;
    await act(async () => { root = hydrateRoot(container, view, {onRecoverableError:error => errors.push(error)}); });
    expect(errors).toEqual([]);
    expect(container.textContent).toContain('Try it');
    expect(window.location.hash).toBe('#step-3');
    await act(async () => root.unmount());
    container.remove();
    window.history.replaceState(null, '', '/');
    vi.unstubAllGlobals();
  });

  it('does not advance the lesson when arrow keys are used inside resources', () => {
    vi.stubGlobal('matchMedia', () => ({matches:true,addEventListener:vi.fn(),removeEventListener:vi.fn()}));
    const originalScroll = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = vi.fn();
    window.history.replaceState(null, '', '/#step-3');
    const view = render(<LessonPage lesson={getLesson('foundations', 'quantities-and-relationships')!} />);
    fireEvent.click(screen.getByRole('button', {name:'Open lesson resources'}));
    fireEvent.keyDown(screen.getByRole('button', {name:'Close resources'}), {key:'ArrowRight'});
    expect(window.location.hash).toBe('#step-3');
    fireEvent.keyDown(screen.getByRole('button', {name:'Close resources'}), {key:'Escape'});
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    view.unmount();
    HTMLElement.prototype.scrollIntoView = originalScroll;
    window.history.replaceState(null, '', '/');
    vi.unstubAllGlobals();
  });
});
