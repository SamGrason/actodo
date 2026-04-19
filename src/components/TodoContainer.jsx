import AddTodoForm from "./AddTodoForm"
import TodoList from "./TodoList"
import { useState } from "react"

function TodoContainer() {
    const [ActArr, setActArr] = useState([])

    return (
        <div className="flex flex-wrap gap-7">
            <AddTodoForm ActArr={ActArr} setActArr={setActArr} />
            <TodoList ActArr={ActArr} setActArr={setActArr} />
        </div>
    )
}
export default TodoContainer