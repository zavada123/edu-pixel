/** Puts the task text into the element: `**word**` marks a button or field name. */
export function renderTaskText(element: HTMLElement, text: string): void {
  element.replaceChildren(
    ...text.split(/(\*\*[^*]+\*\*)/g).map((part) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        const strong = document.createElement("strong");
        strong.textContent = part.slice(2, -2);
        return strong;
      }
      return document.createTextNode(part);
    })
  );
}

/** Makes an element with a class and, optionally, text. */
export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

export function link(
  className: string,
  href: string,
  text: string
): HTMLAnchorElement {
  const node = element("a", className, text);
  node.href = href;
  return node;
}
