import { commonButton } from "./components/button";
import { createDynamicForm, overlay } from "./components/dynamic-form";
import { formConfig } from "./config/form-config";
import {
  allProjectsId,
  click_event,
  projects,
  selectedProjectId,
  tag_div,
} from "./data/const";
import { render } from ".";

function closeTodoForm() {
  overlay.innerHTML = "";
  overlay.classList.remove("show");
  setTimeout(() => overlay.remove(), 200);
}

function getTodoTimestamp(todo) {
  const timestamp = new Date(todo.dueDate).getTime();
  return Number.isNaN(timestamp) ? Number.NEGATIVE_INFINITY : timestamp;
}

function getInputDateTimeValue(value) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
}

function formatDueDate(value) {
  if (!value) {
    return "N/A";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString("vi-VN");
}

export function mountTodo() {
  const todoList = document.getElementById("mainTodo");
  if (!todoList) {
    throw new Error("Todo container not found");
  }

  todoList.innerHTML = "";
  todoList.appendChild(renderTodo());
}

export function renderTodo() {
  const modal = document.createElement(tag_div);
  const currentProject =
    selectedProjectId === allProjectsId
      ? null
      : projects.find((project) => project.id === selectedProjectId) || null;
  //header
  const header = document.createElement(tag_div);
  header.classList.add("task-header");
  const title = document.createElement("h2");
  title.textContent = currentProject ? `Tasks - ${currentProject.name}` : "Tasks - All";
  header.append(
    title,
    commonButton(click_event, () => openForm(), "add task", "c-btn"),
  );

  //list
  const object = (currentProject ? [currentProject] : projects)
    .flatMap((project) =>
      project.todos.map((todo) => ({
        ...todo,
        projectId: project.id,
        projectName: project.name,
      })),
    )
    .sort((a, b) => getTodoTimestamp(b) - getTodoTimestamp(a));
  const list = document.createElement(tag_div);
  list.classList.add("task-modal");
  object.forEach((item) => {
    const card = document.createElement(tag_div);
    card.classList.add("todo-card");

    const titleText = document.createElement("h3");
    titleText.textContent = item.title;

    const descriptionText = document.createElement("p");
    descriptionText.textContent = item.description;

    const dueDateText = document.createElement("p");
    dueDateText.innerHTML = `<strong>Due:</strong> ${formatDueDate(item.dueDate)}`;

    const projectText = document.createElement("p");
    projectText.innerHTML = `<strong>Project:</strong> ${item.projectName}`;

    const priorityTag = document.createElement("span");
    priorityTag.classList.add("priority", item.prio);
    priorityTag.textContent = item.prio;

    const actions = document.createElement(tag_div);
    actions.classList.add("todo-actions");
    actions.append(
      commonButton(
        click_event,
        () => openForm(item, item.projectId),
        "edit",
        "todo-action-btn",
      ),
      commonButton(
        click_event,
        () => deleteTodo(item.projectId, item.id),
        "delete",
        "todo-action-btn todo-delete-btn",
      ),
    );

    card.append(
      titleText,
      descriptionText,
      projectText,
      dueDateText,
      priorityTag,
      actions,
    );
    list.appendChild(card);
  });
  modal.append(header, list);
  return modal;
}

function openForm(todo = null, projectId = projects[0]?.id) {
  formConfig.forEach((item) => {
    if (item.name === "obj") {
      item.options = projects.map((p) => p.name);
    }
  });

  const form = createDynamicForm(
    formConfig,
    (data) => {
      if (todo) {
        updateTodo(projectId, todo.id, data);
        return;
      }
      saveTodo(data);
    },
    todo
      ? {
          obj:
            projects.find((project) => project.id === projectId)?.name ||
            projects[0].name,
          title: todo.title,
          dueDate: getInputDateTimeValue(todo.dueDate),
          prio: todo.prio,
          description: todo.description,
        }
      : {
          title: "",
          dueDate: "",
          prio: "low",
          obj: currentProjectName(),
          description: "",
        },
  );
  document.body.appendChild(form);
}

function currentProjectName() {
  if (selectedProjectId !== allProjectsId) {
    return projects.find((project) => project.id === selectedProjectId)?.name || "";
  }

  return projects[0]?.name || "";
}

function saveTodo(data) {
  const project = projects.find((p) => p.name === data.obj);
  if (!project) {
    throw new Error("Project not found");
  }
  const newTodo = {
    id: project.todos.length + 1,
    title: data.title,
    description: data.description,
    dueDate: data.dueDate,
    prio: data.prio,
  };
  project.todos.push(newTodo);
  closeTodoForm();
  render();
}

function updateTodo(projectId, todoId, data) {
  const sourceProject = projects.find((project) => project.id === projectId);
  if (!sourceProject) {
    throw new Error("Todo not found");
  }

  const todoIndex = sourceProject.todos.findIndex((todo) => todo.id === todoId);
  if (todoIndex === -1) {
    throw new Error("Todo not found");
  }

  const targetProject = projects.find((project) => project.name === data.obj);
  if (!targetProject) {
    throw new Error("Project not found");
  }

  const updatedTodo = {
    ...sourceProject.todos[todoIndex],
    title: data.title,
    description: data.description,
    dueDate: data.dueDate,
    prio: data.prio,
  };

  sourceProject.todos.splice(todoIndex, 1);
  targetProject.todos.push(updatedTodo);

  closeTodoForm();
  render();
}

function deleteTodo(projectId, todoId) {
  const shouldDelete = window.confirm("Ban co chac muon xoa todo nay khong?");
  if (!shouldDelete) {
    return;
  }

  const project = projects.find((item) => item.id === projectId);
  if (!project) {
    throw new Error("Todo not found");
  }

  const todoIndex = project.todos.findIndex((todo) => todo.id === todoId);
  if (todoIndex === -1) {
    throw new Error("Todo not found");
  }

  project.todos.splice(todoIndex, 1);
  render();
}
