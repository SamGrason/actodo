import { useState } from "react"
import TodoItem from "./TodoItem"

function TodoList(props) {

    const ActArr = props.ActArr
    const setActArr = props.setActArr

    return (
        <div className="bg-[#BDB4EA] border-transparent rounded-md p-2 grow">
            <h1 className="text-2xl font-medium">Today's Activity</h1>
            {ActArr.length === 0 ? <p>You Havent Added anything yet...</p> : ""}
            <ul>
                {
                    ActArr.map(function (item, index) {
                        return <TodoItem activity={item.activity} id={item.id} index={index}
                            ActArr={ActArr} setActArr={setActArr} />
                    })
                }
            </ul>
        </div>
    )

}
export default TodoList