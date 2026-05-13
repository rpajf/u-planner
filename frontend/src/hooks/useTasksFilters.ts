import { useReducer } from "react";
import {
  type Task,
  type CreateTaskPayload,
  type UpdateTaskPayload,
} from "@/api/tasks";

type TaskFiltersProps = {
  taskId: string;
};
type Status = "new" | "pending" | "done" | null;
type FilterState = {
  page: number;
  pageSize: number;
  search: string;
  status: "new" | "pending" | "done" | null;
};
const initialState: FilterState = {
  page: 0,
  pageSize: 12,
  search: "",
  status: null,
};
type Action =
  | { type: "NEXT_PAGE" }
  | { type: "PREV_PAGE" }
  | { type: "FILTER" }
  | { type: "RESET" }
  | { type: "SET_SEARCH"; value: string }
  | { type: "SET_STATUS"; value: FilterState["status"] };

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
      return { ...state, search: action.value, page: 1 };
    case "SET_STATUS":
      return { ...state, status: action.value, page: 1 };
    default:
      return state;
  }
};

export const useTaskFilters = () => {
  const [state, dispatch] = useReducer(filterReducer, initialState);
  const nextPage = () => {
    dispatch({type: 'NEXT_PAGE'})
  };
  const prevPage = () => {
    dispatch({type: 'PREV_PAGE'})
  }
  const handleSetStatus = (value:Status) => {
    dispatch({type: "SET_STATUS", value: value})
  }
  return {state, nextPage, prevPage, handleSetStatus}
};

