export let projects = [
  {
    id: "1",
    name: "Project A",
    priority: "high",
    todos: [
      {
        id: "1",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
      {
        id: "2",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
      {
        id: "3",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
      {
        id: "4",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
      {
        id: "5",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
      {
        id: "6",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
    ],
  },
  {
    id: "2",
    name: "Project B",
    priority: "low",
    todos: [
      {
        id: "1",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
    ],
  },
  {
    id: "3",
    name: "Project C",
    priority: "medium",
    todos: [
      {
        id: "1",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
      {
        id: "2",
        title: "todo a1",
        description: "description",
        dueDate: "dueDate",
        prio: "low",
      },
    ],
  },
];
export const allProjectsId = "all";
export let selectedProjectId = allProjectsId;

export function setSelectedProjectId(projectId) {
  selectedProjectId = projectId;
}

export const tag_div = "div";
export const click_event = "click";
export const type_btn = "button";
