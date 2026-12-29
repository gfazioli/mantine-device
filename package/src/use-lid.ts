import { useIsomorphicEffect } from '@mantine/hooks';

/** What is on a shut screen cannot be reached. `inert` is set here and never rendered: the server's
 *  page has none, so a page with no script shows the laptop open and working. */
export function useLid(
  root: React.RefObject<HTMLElement | null>,
  screen: React.RefObject<HTMLElement | null>,
  closed: boolean,
  type: string
) {
  useIsomorphicEffect(() => {
    const box = root.current!;
    const content = screen.current!;
    if (closed && content.contains(content.ownerDocument.activeElement)) {
      // The focus would fall to the page: it waits on the frame, and Tab goes on from there.
      if (!box.hasAttribute('tabindex')) {
        box.setAttribute('tabindex', '-1');
        box.addEventListener('blur', () => box.removeAttribute('tabindex'), { once: true });
      }
      box.focus({ preventScroll: true });
    }
    content.toggleAttribute('inert', closed);
  }, [closed, type, root, screen]);
}
