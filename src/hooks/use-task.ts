import useLocalStorage from "use-local-storage";
import { Task, TASKS_KEY, TaskState } from "../models/task";

export default function useTask() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(TASKS_KEY, [])
  
  function prepareTask() {
    setTasks([...tasks, {
      id: crypto.randomUUID(),
      title: "",
      state: TaskState.Creating
    }])
  }

  function updateTask(id: string, payload: {title: Task['title']}) {
    setTasks(tasks.map((task) => 
      task.id === id ? {
        ...task, state: TaskState.Created, ...payload
        } : task)
      )
  }

  return {
    prepareTask,
    updateTask
  }
}