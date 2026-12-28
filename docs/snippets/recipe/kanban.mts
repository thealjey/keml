const tasks = [
  {
    id: 1,
    label: "To Do",
    items: [{ id: 1, label: "Find out where Soul Stone is" }],
  },
  {
    id: 2,
    label: "In Progress",
    items: [
      { id: 2, label: "Collect Time Stone from Dr. Strange" },
      { id: 3, label: "Collect Mind Stone from Vision" },
      { id: 4, label: "Collect Reality Stone from the Collector" },
    ],
  },
  {
    id: 3,
    label: "Done",
    items: [
      { id: 5, label: "Collect Power Stone from Xandar" },
      { id: 6, label: "Collect Space Stone from Asgard" },
    ],
  },
];

const getDropZone = (
  action: string,
  dstGroup: number,
  dstTask: string | number,
) => `<div class="dropzone-stand-in">
  <div class="dropzone"></div>
  <div
    dropzone
    if:dropping="${action}"
    if="${action}"
    class="dropzone"
    x-class="placeholder"
    on:dropcomplete="commitTaskDrop"
    fetch="commitTaskDrop"
    action="javascript:moveKanbanTask"
    result="kanbanBoard"
  >
    <div link:data-height="taskHeight">
      <input type="hidden" name="src-group" accept="src-group">
      <input type="hidden" name="dst-group" value="${dstGroup}">
      <input type="hidden" name="src-task" accept="src-task">
      <input type="hidden" name="dst-task" value="${dstTask}">
    </div>
  </div>
</div>`;

const loadKanbanBoard = () =>
  new Response(
    tasks
      .map(
        group =>
          `<div class="task-column">
  <h2>${group.label}</h2>
  <ul class="tasks">
    ${group.items
      .map(
        task =>
          `${getDropZone(`droppingTask_${task.id}`, group.id, task.id)}
    <li
      draggable="true"
      effect-allowed="move"
      if:dragging="draggingTask_${task.id}"
      if="draggingTask_${task.id}"
      class="task"
      x-class="task dragged-task"
      x-ref:height="taskHeight"
    >
      ${task.label}
      <input type="hidden" accept="src-group" value="${group.id}">
      <input type="hidden" accept="src-task" value="${task.id}">
    </li>`,
      )
      .join("")}
    ${getDropZone(`droppingGroup_${group.id}`, group.id, "")}
  </ul>
</div>`,
      )
      .join(""),
  );

const moveKanbanTask = ({ url }: Request) => {
  const params = new URL(url).searchParams;
  const srcGroup = +(params.get("src-group") ?? "");
  const srcTask = +(params.get("src-task") ?? "");
  const dstGroup = +(params.get("dst-group") ?? "");
  const dstTask = +(params.get("dst-task") ?? "");

  const source = tasks.find(group => group.id === srcGroup);
  const destination = tasks.find(group => group.id === dstGroup);
  if (!source || !destination) {
    return new Response(null, { status: 400 });
  }

  const index = source.items.findIndex(task => task.id === srcTask);
  if (index === -1) {
    return new Response(null, { status: 404 });
  }

  const [task] = source.items.splice(index, 1);
  const target = destination.items.findIndex(task => task.id === dstTask);
  destination.items.splice(
    target === -1 ? destination.items.length : target,
    0,
    task!,
  );

  return loadKanbanBoard();
};

Object.assign(globalThis, { loadKanbanBoard, moveKanbanTask });
