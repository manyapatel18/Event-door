import React, { useState } from "react";
import "./Auth.css";

const Auth = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Create Account</h2>
                <p className="subtitle">Join EventDoor to start planning</p>

                <div className="tab-switch">
                    <button className="tab active">Login</button>
                    <button className="tab ">Sign Up</button>
                </div>

                <form className="auth-form">
                    <label>Full Name</label>
                    <input type="text" placeholder="John Doe" />

                    <label>Email</label>
                    <input type="email" placeholder="example@gmail.com" />

                    <label>Password</label>
                    <div className="password-field">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                        />
                        <span
                            className="eye"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            👁
                        </span>
                    </div>

                    <div className="checkbox">
                        <input type="checkbox" />
                        <span>I want to register as a vendor</span>
                    </div>

                    <button type="submit" className="submit-btn">
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Auth;
