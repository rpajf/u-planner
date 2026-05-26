import { useMemo, useReducer } from "react";
import { type Task, type TaskStatus } from "@/api/tasks";

export type TaskStatusFilter = TaskStatus | "all";

type FilterState = {
  page: number;
  pageSize: number;
  search: string;
  status: TaskStatusFilter;
  month: string;
};

const initialState: FilterState = {
  page: 0,
  pageSize: 12,
  search: "",
  status: "all",
  month: "",
};

type Action =
  | { type: "NEXT_PAGE" }
  | { type: "PREV_PAGE" }
  | { type: "RESET" }
  | { type: "SET_SEARCH"; value: string }
  | { type: "SET_STATUS"; value: TaskStatusFilter }
  | { type: "SET_MONTH"; value: string };

const filterReducer = (state: FilterState, action: Action) => {
  switch (action.type) {
    case "NEXT_PAGE":
      return { ...state, page: state.page + 1 };
    case "PREV_PAGE": {
      const firstPage = state.page === 0;
      return { ...state, page: firstPage ? state.page : state.page - 1 };
    }
    case "RESET":
      return initialState;
    case "SET_SEARCH":
      return { ...state, search: action.value, page: 0 };
    case "SET_STATUS":
      return { ...state, status: action.value, page: 0 };
    case "SET_MONTH":
      return { ...state, month: action.value, page: 0 };
    default:
      return state;
  }
};

const getDateMonthKey = (value?: string | null) => {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
};

const taskMatchesMonth = (task: Task, month: string) => {
  if (!month) return true;

  return getDateMonthKey(task.dueDate) === month;
};

const defaultGetStatus = (task: Task) => task.status;

const taskMatchesSearch = (task: Task, search: string) => {
  const query = search.trim().toLowerCase();

  if (!query) return true;

  const searchableText = [
    task.title,
    task.description,
    task.priority,
    task.status,
    task.checklist.map((item) => item.text).join(" "),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return searchableText.includes(query);
};

export const filterTasks = (
  tasks: Task[],
  state: Pick<FilterState, "search" | "status" | "month">,
  getStatus: (task: Task) => TaskStatus = defaultGetStatus,
) => {
  return tasks.filter((task) => {
    const matchesSearch = taskMatchesSearch(task, state.search);
    const matchesStatus =
      state.status === "all" || getStatus(task) === state.status;
    const matchesMonth = taskMatchesMonth(task, state.month);

    return matchesSearch && matchesStatus && matchesMonth;
  });
};

export const useTaskFilters = (
  tasks: Task[] = [],
  getStatus: (task: Task) => TaskStatus = defaultGetStatus,
) => {
  const [state, dispatch] = useReducer(filterReducer, initialState);
  const filteredTasks = useMemo(
    () =>
      filterTasks(
        tasks,
        { search: state.search, status: state.status, month: state.month },
        getStatus,
      ),
    [tasks, state.search, state.status, state.month, getStatus],
  );
  const hasActiveFilters =
    state.search.trim().length > 0 ||
    state.status !== "all" ||
    state.month.length > 0;

  const nextPage = () => {
    dispatch({ type: "NEXT_PAGE" });
  };
  const prevPage = () => {
    dispatch({ type: "PREV_PAGE" });
  };
  const handleSetSearch = (value: string) => {
    dispatch({ type: "SET_SEARCH", value });
  };
  const handleSetStatus = (value: TaskStatusFilter) => {
    dispatch({ type: "SET_STATUS", value });
  };
  const handleSetMonth = (value: string) => {
    dispatch({ type: "SET_MONTH", value });
  };
  const resetFilters = () => {
    dispatch({ type: "RESET" });
  };

  return {
    state,
    filteredTasks,
    hasActiveFilters,
    nextPage,
    prevPage,
    handleSetSearch,
    handleSetStatus,
    handleSetMonth,
    resetFilters,
  };
};
