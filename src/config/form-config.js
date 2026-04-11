export const formConfig = [
  { name: "obj", label: "Objects", type: "select", options: [] },
  { name: "title", label: "Title", type: "text", required: true },
  {
    name: "dueDate",
    label: "Due date",
    type: "datetime-local",
    required: true,
  },
  {
    name: "prio",
    label: "Priority",
    type: "select",
    options: ["low", "medium", "high"],
  },
  { name: "description", label: "Description", type: "textarea" },
];
