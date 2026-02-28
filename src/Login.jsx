import React, { useState } from "react";

const Login = () =>{

    const [username, setUserName] = useState("")
    const [password,setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleName = (e) =>{
        setUserName(e.target.value);
    };

    const handlePass = (e) =>{
        setPassword(e.target.value);
    };
    const handleSubmit = (e) =>{
        e.preventDefault(); //prevent page refresh

        if(username == "user" && password ==="password") {
            setMessage("Welcome, user!");
        }else{
            setMessage("Invalid username or password");
        }

    };
    return(
        <div>
            <h1>Login Page</h1>
            <div>
                <form action="">
                    <label htmlFor="" style={{display:"block"}}>
                        Username: <input type="text" placeholder="username"  required onChange={handleName} value={username}/>
                    </label>
                    <label htmlFor="">
                        Password: <input type="password" placeholder="password" required onChange={handlePass} value={password}/>
                    </label><br />
                    <button type="submit" onClick={handleSubmit}>submit</button>
                </form>

                {message && <h3>{message}</h3>}
            </div>
        </div>
    )
}

export default Login;