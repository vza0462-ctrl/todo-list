import { tag_div, type_btn } from "../data/const";

export const overlay = document.createElement("div");
export function createDynamicForm(config, onSubmit, defaultData = {}) {
  overlay.innerHTML = "";
  overlay.classList.add("modal-overlay");
  const form = document.createElement("form");
  form.classList.add("todo-form");
  overlay.appendChild(form);
  config.forEach((filed) => {
    const wrapper = document.createElement(tag_div);

    const label = document.createElement("label");
    label.textContent = filed.label;

    let input;

    if (filed.type === "textarea") {
      input = document.createElement("textarea");
    } else if (filed.type === "select") {
      input = document.createElement("select");

      filed.options.forEach((opt) => {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        input.appendChild(option);
      });
    } else {
      input = document.createElement("input");
      input.type = filed.type;
    }
    input.name = filed.name;
    input.value = defaultData[filed.name] || "";
    input.required = Boolean(filed.required);

    wrapper.append(label, input);
    form.appendChild(wrapper);
  });

  const submit = document.createElement(type_btn);
  submit.textContent = "Save";

  form.appendChild(submit);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const result = Object.fromEntries(data.entries());

    onSubmit(result);
  });

  function closePopup() {
    overlay.innerHTML = "";
    overlay.classList.remove("show");
    setTimeout(() => overlay.remove(), 200);
  }

  // cancel
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.textContent = "Cancel";
  cancel.onclick = closePopup;

  form.appendChild(cancel);

  // click ngoài
  overlay.onclick = (e) => {
    if (e.target === overlay) closePopup();
  };

  // animation
  requestAnimationFrame(() => {
    overlay.classList.add("show");
  });

  return overlay;
}
