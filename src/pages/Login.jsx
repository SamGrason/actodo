import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

function Login(props) {
    const [esuername, setEusername] = useState()
    const [epassword, setEpassword] = useState()
    const [ruser, setRuser] = useState(true)
    const [userfound, setUserfound] = useState(false)
    const users = props.users
    const navigate = useNavigate()


    function handleUInput(evt) {
        setEusername(evt.target.value)
    }

    function handlePInput(evt) {
        setEpassword(evt.target.value)
    }


    function checkUser() {
        users.forEach(function (item) {
            if (item.username === esuername && item.password === epassword) {
                setUserfound(true)
                setRuser(true)
                navigate("/landing" , {state:{user:esuername}})
            }
            
        })

        if(userfound===false){
            setRuser(false)
        }
    }

    return (
        <div>
            <div className="bg-black p-10">
                <div className="bg-[#EFEFEF] p-10 border rounded-md" >
                    <h1 className="text-3xl">Hey Hi</h1>
                    {ruser ? <p>I help you manage your activities after you login :)</p> : <p className="text-red-600  font-medium ">Please Signup Before logining in !</p>}


                    <div className="flex flex-col gap-2 my-2">
                        <input type="text"
                            className="w-52 border p-1 border-black rounded-md bg-transparent"
                            placeholder="Username" onChange={handleUInput} />
                        <input type="text"
                            className="w-52 border p-1 border-black rounded-md bg-transparent"
                            placeholder="Password" onChange={handlePInput} />

                        <button className="bg-[#FCA201] w-24 p-1 rounded-md font-medium" onClick={checkUser}>
                            Login
                        </button>
                        <p>Don't have an account ? <Link to={"/signup"} className="underline">Signup</Link></p>

                    </div>

                </div>
            </div>
        </div>
    )

}
export default Login