const buttonTag = "button";

export function commonButton(eventType, onEvent, text, className) {
  const button = document.createElement(buttonTag);
  button.type = buttonTag;
  button.className = className;
  button.textContent = text;

  if (onEvent) {
    button.addEventListener(eventType, onEvent);
  }

  return button;
}
