import {
    useState
}
from "react";

import {
    register
}
from "../../services/UserService";

function RegisterForm()
{
    const [
        userName,
        setUserName
    ] = useState("");

    const [
        email,
        setEmail
    ] = useState("");

    const [
        password,
        setPassword
    ] = useState("");

    const [
        message,
        setMessage
    ] = useState("");

    const submit = async () =>
    {
        if (!userName.trim())
        {
            setMessage(
                "Username is required"
            );
            return;
        }

        if (!email.trim())
        {
            setMessage(
                "Email is required"
            );
            return;
        }

        if (!password.trim())
        {
            setMessage(
                "Password is required"
            );
            return;
        }

        try
        {
            await register(
                userName,
                email,
                password
            );

            setMessage(
                "User created"
            );

            setUserName("");
            setEmail("");
            setPassword("");
        }
        catch
        {
            setMessage(
                "Register failed"
            );
        }
    };

    return (

        <div
            className="login-page"
        >

            <div
                className="form-container"
            >

                <h1>
                    Register
                </h1>

                <input
                    placeholder="Username"
                    value={userName}
                    onChange={
                        e =>
                            setUserName(
                                e.target.value
                            )
                    }
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={
                        e =>
                            setEmail(
                                e.target.value
                            )
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={
                        e =>
                            setPassword(
                                e.target.value
                            )
                    }
                />

                <button
                    onClick={submit}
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

export default RegisterForm;