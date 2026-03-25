// Filename - App.js

import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
} from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/login";
import AppForm from "./components/AppForm";
import ViewHistory from "./components/ViewHistory";
import ForgotPassword from "./components/ForgotPassword";
import Front from "./components/Front";

function App() {
    return (
        <Router>

            <Routes>
                <Route path="/" element={<Front/>}/>
                 <Route path="/Register" element={<Register/>} />

                 <Route path="/Login" element={<Login />} />
                 <Route path="/ForgotPassword" element={<ForgotPassword/>}/>
                <Route
                    path="/AppForm"
                    element={<AppForm />}
                />
                <Route path="/ViewHistory" element={<ViewHistory />} />
            </Routes>
        </Router>
    );
}

export default App;