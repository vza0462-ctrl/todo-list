import { render } from ".";
import { alertMessage } from "./components/alert";
import { addForm } from "./components/form";
import {
  allProjectsId,
  projects,
  selectedProjectId,
  setSelectedProjectId,
} from "./data/const";

export function createLayout() {
  const content = document.createElement("ul");
  content.innerHTML = `
    <button type="button" class="add-pro">Add Project</button>    
    <li class="pro-item">
      <button
        type="button"
        class="project-filter ${selectedProjectId === allProjectsId ? "active" : ""}"
        data-id="${allProjectsId}"
      >
        All - (${projects.reduce((total, project) => total + project.todos.length, 0)})
      </button>
    </li>
    ${projects.map(item => 
      `<li class="pro-item">
      <button
        type="button"
        class="project-filter ${selectedProjectId === item.id ? "active" : ""}"
        data-id="${item.id}"
      >
        ${item.name} - (${item.todos.length})
      </button>
      <button type="button" class="edit-pro" data-id="${item.id}">Edit</button> 
      <button type="button" class="del-pro" data-id="${item.id}">Delete</button></li>`).join("")}
  `;
  eventForSingleBtn(".add-pro", content);
  clickEventForElement(".project-filter",content);
  clickEventForElement(".edit-pro",content);
  clickEventForElement(".del-pro",content);

  return content;
}

function clickEventForElement(className, tag) {
  tag.querySelectorAll(className).forEach(btn => {
  btn.addEventListener("click", (e) => {
    const id = e.target.dataset.id;
    if (className===".project-filter") {
      setSelectedProjectId(id);
      render();
      return;
    }
    if (className===".edit-pro") {
      showForm(tag,"edit");
      const project = projects.find(p => p.id === id);
      if (!project) {
        alert("Project not found");
        return;
      }
      tag.querySelector(".project-input").value = project.name;
      tag.querySelector(".project-priority").value = project.priority;
      tag.querySelector(".save-pro").dataset.id = id;
    }
    if (className===".del-pro") {
      deleteProject(id)
      render();
    }
  })});
}

function eventForSingleBtn(className,tag) {
  tag.querySelector(className).addEventListener("click", (e) => {
    showForm(tag,"add");
  });
}

function showForm(content,status){
  content.innerHTML += addForm();
  content.addEventListener("click", (e) => {
    if (e.target.matches(".add-pro")) {
      content.querySelector(".modal").style.display = "flex";
    }
  });
  content.addEventListener("click", (e) => {
    if (e.target.matches(".save-pro")) {
      const n = content.querySelector(".project-input").value.trim();
      const p = content.querySelector(".project-priority").value;
      if(status==="add"){
        const newProject = getNewProject(content, Date.now().toString(), n, p);
        if (!newProject) {
          return;
        }
        projects.push(newProject);
      }
      if(status==="edit"){
        const id_pre = content.querySelector(".save-pro").dataset.id;
        const updatedProject = getNewProject(content, id_pre, n, p);
        if (!updatedProject) {
          return;
        }
        editProject(id_pre, updatedProject);
      }
      alertMessage("Save has Succeeded!");
      content.querySelector(".modal").style.display = "none";
      render();
    }

    if (e.target.matches(".close-modal")) {
      content.querySelector(".modal").style.display = "none";
      render();
    }
  });
  content.querySelector(".modal").addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    e.target.style.display = "none";
  }
});
}

function editProject(id, newData) {
  const project = projects.find(p => p.id === id);

  if (!project) {
    throw new Error("Project not found");
  }

  if (newData.name !== undefined) project.name = newData.name;
  if (newData.priority !== undefined) project.priority = newData.priority;
}

function getNewProject(content,id, n, p) {
  try {content.querySelector(".project-input").value.trim();
    const name = n;
    const priority = p;
    if (!name) {
      throw new Error("Project name is required");
    }
    const newProject = {
      id: id,
      name,
      priority,
      todos: []
    };
    return newProject;
  } catch (err) {
    alert(err.message);
  }
}

function deleteProject(id) {
  const index = projects.findIndex(p => p.id === id);

  if (index === -1) {
    throw new Error("Project not found");
  }

  projects.splice(index, 1);
  if (selectedProjectId === id) {
    setSelectedProjectId(allProjectsId);
  }
}
