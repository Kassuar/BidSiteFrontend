import { Routes, Route, Navigate } from "react-router-dom";

import LoginForm from "./components/LoginForm/LoginForm";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import AuctionList from "./components/AuctionList/AuctionList";
import AuctionDetails from "./components/AuctionDetails/AuctionDetails";
import AuctionForm from "./components/AuctionForm/AuctionForm";
import Navbar from "./components/Navbar/Navbar";

function App() {

    const token = sessionStorage.getItem("token");
    

    return (
        <>
            {token && <Navbar />}

            <Routes> 

                <Route
                    path="/"
                    element={
                        token
                            ? <Navigate to="/auctions" />
                            : <LoginForm />
                    }
                />

                <Route
                    path="/register"
                    element={<RegisterForm />}
                />

                <Route
                    path="/auctions"
                    element={
                        token
                            ? <AuctionList />
                            : <Navigate to="/" />
                    }
                />

                <Route
                    path="/auction/:id"
                    element={
                        token
                            ? <AuctionDetails />
                            : <Navigate to="/" />
                    }
                />

                <Route
                    path="/create"
                    element={
                        token
                            ? <AuctionForm />
                            : <Navigate to="/" />
                    }
                />

            </Routes>
        </>
    );
}

export default App;