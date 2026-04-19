import { useState } from "react"

function AddTodoForm(props) {
    const ActArr = props.ActArr
    const setActArr = props.setActArr
    const [newAct, setnewAct] = useState("")

    function handleAct(event){
        setnewAct(event.target.value)
    }

    function handleAdd(){
        if(newAct.trim() === "") return;
        setActArr([...ActArr, { id: ActArr.length + 1, activity: newAct }])
        setnewAct("")
    }

    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-medium">Manage Activities</h2>
            <div>
                <input 
                    type="text" 
                    value={newAct} 
                    onChange={handleAct} 
                    className="border bg-transparent p-1" 
                    placeholder="Add activity..." 
                />
                <button 
                    className="bg-black text-white border p-1" 
                    onClick={handleAdd}
                >
                    Add
                </button>
            </div>
        </div>
    )
}

export default AddTodoForm