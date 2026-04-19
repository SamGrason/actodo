function TodoItem(props) {
    const ActArr = props.ActArr
    const setActArr = props.setActArr

    function handleDelete(deleteid) {
        var temparr = ActArr.filter(function(item){
            if (item.id == deleteid) {
                return false
            } else {
                return true
            }
        })
        setActArr(temparr)
    }

    return (
        <div className="flex justify-between">
            <li>{props.index + 1}.{props.activity}</li>
            <button className="text-red-600 font-medium cursor-pointer" onClick={()=>handleDelete(props.id)}>Delete</button>
        </div>

    )
}
export default TodoItem