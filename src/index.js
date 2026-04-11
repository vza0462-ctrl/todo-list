import "./styles.css";
import "./modal-form.css";
import { createLayout } from "./dashboard";
import { mountTodo } from "./todo";

const root = document.getElementById("mainNav");
render();

export function render() {
  root.innerHTML = "";
  root.appendChild(createLayout());
  mountTodo();
}
