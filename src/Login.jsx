import React, { useState } from "react";

const Login = () =>{

    const [username, setUserName] = useState("")
    const [password,setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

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

        setSubmitted(true);

    };
    return(
        <div>
            <h1>Login Page</h1>

            {!submitted ? (
                <form onSubmit={handleSubmit}>
                    <label>Username:</label>
                         <input type="text" placeholder="username"  required onChange={handleName} value={username}/>
                    <br />
                    <label>Password:</label>
                         <input type="password" placeholder="password" required onChange={handlePass} value={password}/>
                    <br />
                    <button type="submit">submit</button>
                </form>
            ) :(
                <h3>{message}</h3>
            )}
            
        </div>
    )
}

export default Login;