import ejs, { type Data } from "ejs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

let id = 0;
let todos: Todo[] = [];

interface Context {
  todos: Todo[];
  activeTodos: Todo[];
  completedTodos: Todo[];
  routeTodos: Todo[];
  totalCount: number;
  activeCount: number;
  completedCount: number;
}

const context = (data: Data = {}) =>
  Object.defineProperties(data, {
    todos: { enumerable: true, get: () => todos },
    activeTodos: {
      enumerable: true,
      get(this: Context) {
        return this.todos.filter(({ completed }) => !completed);
      },
    },
    completedTodos: {
      enumerable: true,
      get(this: Context) {
        return this.todos.filter(({ completed }) => completed);
      },
    },
    routeTodos: {
      enumerable: true,
      get(this: Context) {
        switch (data["route"]) {
          case "home":
            return this.todos;
          case "active":
            return this.activeTodos;
          case "completed":
            return this.completedTodos;
        }
        return [];
      },
    },
    totalCount: {
      enumerable: true,
      get(this: Context) {
        return this.todos.length;
      },
    },
    activeCount: {
      enumerable: true,
      get(this: Context) {
        return this.activeTodos.length;
      },
    },
    completedCount: {
      enumerable: true,
      get(this: Context) {
        return this.completedTodos.length;
      },
    },
  });

const templates = fileURLToPath(new URL("./templates", import.meta.url));

const render = async (name: string, data?: Data) =>
  new Response(
    await ejs.renderFile(join(templates, `${name}.ejs`), context(data), {
      views: [templates],
    }),
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );

const idPattern = new URLPattern({ pathname: "/:id(\\d+)/" });

const findTodo = (url: string) => {
  const id = +(idPattern.exec(url)?.pathname.groups["id"] ?? "");
  if (!id) {
    return;
  }
  for (const todo of todos) {
    if (id === todo.id) {
      return todo;
    }
  }
};

/*
 * Resolvers.
 *
 * Notice how they're all the same?
 * And how none of this even knows that KEML exists?
 *
 * It's just a server that renders HTML.
 */

const getAll: Resolver = () => render("index", { route: "home" });

const getAllPartial: Resolver = () => render("content", { route: "home" });

const getActive: Resolver = () => render("index", { route: "active" });

const getActivePartial: Resolver = () => render("content", { route: "active" });

const getCompleted: Resolver = () => render("index", { route: "completed" });

const getCompletedPartial: Resolver = () =>
  render("content", { route: "completed" });

const getTodo: Resolver = ({ url }) => {
  const u = new URL(url);
  const state = u.searchParams.get("state");
  const todo = findTodo(url);

  return todo ?
      render("item", { ...todo, state })
    : new Response(null, { status: 404 });
};

const createTodo: Resolver = async req => {
  const data = await req.formData();
  const title = data.get("todo");

  title &&
    typeof title === "string" &&
    todos.push({ id: ++id, title, completed: false });

  return new Response();
};

const renameTodo: Resolver = async req => {
  const data = await req.formData();
  const title = data.get("todo");
  const todo = findTodo(req.url);

  if (title && typeof title === "string" && todo) {
    todo.title = title;
    return new Response(title);
  }

  return new Response(null, { status: 404 });
};

const toggleAll: Resolver = async req => {
  const data = await req.formData();
  const completed = data.get("completed") === "on";

  for (const todo of todos) {
    todo.completed = completed;
  }

  return new Response();
};

const toggleTodo: Resolver = async req => {
  const data = await req.formData();
  const completed = data.get("completed") === "on";
  const todo = findTodo(req.url);

  if (todo) {
    todo.completed = completed;
    return new Response();
  }

  return new Response(null, { status: 404 });
};

const removeTodo: Resolver = ({ url }) => {
  const todo = findTodo(url);

  if (todo) {
    todos = todos.filter(({ id }) => id !== todo.id);
    return new Response();
  }

  return new Response(null, { status: 404 });
};

const clearCompleted: Resolver = () => {
  todos = context()["activeTodos"];
  return new Response();
};

export const route: Record<
  string,
  Record<string, { full?: Resolver; partial?: Resolver }>
> = {
  "/": {
    GET: { full: getAll, partial: getAllPartial },
    POST: { partial: createTodo },
    PUT: { partial: toggleAll },
    DELETE: { partial: clearCompleted },
  },
  "/active/": { GET: { full: getActive, partial: getActivePartial } },
  "/completed/": { GET: { full: getCompleted, partial: getCompletedPartial } },
  [idPattern.pathname]: {
    GET: { partial: getTodo },
    POST: { partial: renameTodo },
    PUT: { partial: toggleTodo },
    DELETE: { partial: removeTodo },
  },
};
