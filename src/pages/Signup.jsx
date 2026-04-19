import { Link, useNavigate  } from "react-router-dom"
import { useState } from "react"

function Signup(props)
{
    const users = props.users
    const setusers = props.setusers
    const navigate = useNavigate()
    const [eusername, setEusername] = useState("")
    const [epassword, setEpassword] = useState("")
    
    

    function handleUInput(evt) {
        setEusername(evt.target.value)
         
    }

    function handlePInput(evt) {
        setEpassword(evt.target.value)
        
    }
    function addUser(){
        setusers([...users,{username:eusername, password: epassword}])
        
        navigate("/")
    }



    return(
        <div>
            <div className="bg-black p-10">
                <div className="bg-[#EFEFEF] p-10 border rounded-md" >
                    <h1 className="text-3xl">Hey Hi</h1>
                    <p>Sign-Up Here :)</p>
                    

                    <div className="flex flex-col gap-2 my-2">
                        <input type="text"
                        className="w-52 border p-1 border-black rounded-md bg-transparent"
                        placeholder="Username" onChange={handleUInput} />
                        <input type="text"
                        className="w-52 border p-1 border-black rounded-md bg-transparent"
                        placeholder="Password" onChange={handlePInput} />
                        <input type="text"
                        className="w-52 border p-1 border-black rounded-md bg-transparent"
                        placeholder="Confirm Password" />
                        <button className="bg-[#8272DA] w-24 p-1 rounded-md font-medium" onClick={addUser}> 
                            Signup
                        </button>
                        <p>Already have an account ? <Link to={"/"} className="underline">Login</Link></p>

                    </div>

                </div>
            </div>
        </div>
    )
}
export default Signup