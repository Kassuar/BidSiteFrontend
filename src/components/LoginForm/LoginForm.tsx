import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const submit = async () => {

        try {

            const response = await fetch(
                "http://localhost:5021/api/user/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                        "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            console.log(data);

            if(data.token)
            {
                sessionStorage.setItem("token", data.token);

                window.location.href = "/auctions";
            }
            else
            {
                setMessage("Login failed");
            }

        }
        catch 
        {

            setMessage("Server error");

        }

    };

    return (

        <div className="login-page">

            <div className="form-container">

                <h1>Login</h1>

                <input
                    placeholder="Email"
                    
                    value={email}

                    onChange={(e)=>

                    setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>
                    setPassword(
                        e.target.value
                    )}
                />

                <button
                    onClick={submit}
                >
                    Login
                </button>

                <button
                    onClick={() =>
                    navigate(
                        "/register"
                    )}
                >
                    Register
                </button>

                <p>
                    {message}
                </p>

            </div>

        </div>

    );
}

export default LoginForm;