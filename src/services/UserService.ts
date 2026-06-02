const url = "http://localhost:5021/api/user";

export const login = async (
    email: string,
    password: string
) => {

    const response = await fetch(
        `${url}/login`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })
        }
    );

    const data = await response.json();

    sessionStorage.setItem(
        "token",
        data.token
    );

    return data;
};

export const register = async (
    userName: string,
    email: string,
    password: string
) => {

    const response = await fetch(
        `${url}/register`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userName,
                email,
                password
            })
        }
    );

    return await response.json();
};

export const logout = () => {
    sessionStorage.removeItem("token");
};

export const getToken = () => {
    return sessionStorage.getItem("token");
};

export const getUserId = () => {

    const token = sessionStorage.getItem("token");

    if (!token) {
        return null;
    }

    const payload = JSON.parse(
        atob(token.split(".")[1])
    );

    return payload[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
    ];
};