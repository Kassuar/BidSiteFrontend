import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../../services/UserService";

function RegisterForm() {

    const navigate = useNavigate();

    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const submit = async () => {

        try {

            await register(
                userName,
                email,
                password
            );

            setMessage("User created");

            setTimeout(() => {
                navigate("/");
            }, 1500);

        }
        catch {

            setMessage("Register failed");

        }

    };

    return (

        <div className="login-page">

            <div className="form-container">

                <h1>Register</h1>

                <input
                    placeholder="Username"
                    value={userName}
                    onChange={(e) =>
                        setUserName(e.target.value)
                    }
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button onClick={submit}>
                    Register
                </button>

                <p>{message}</p>

            </div>

        </div>

    );
}

export default RegisterForm;