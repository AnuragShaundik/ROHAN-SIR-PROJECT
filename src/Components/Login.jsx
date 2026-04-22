import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


function Login() {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const handleLogin = () => {
        if (!user.email || !user.password) {
            toast.error("Please fill all fields");
            return;
        }

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser && storedUser.email === user.email && storedUser.password === user.password) {
            toast.success("Logged in successfully!");
            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);
        } else {
            toast.error("Invalid credentials or user not found.");
        }
    };

    return (
        <div className="register-container">
            <div className="register-left">
                <h2>Welcome Back</h2>
                <p className="subtext">
                    Log in to continue your interview journey
                </p>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={user.email}
                    onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                    }
                />

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={user.password}
                    onChange={(e) =>
                        setUser({ ...user, password: e.target.value })
                    }
                />

                <button onClick={handleLogin}>Login</button>

                <p className="link">
                    Don't have an account?{" "}
                    <span onClick={() => navigate("/")}>
                        Register
                    </span>
                </p>
            </div>
            
            <div className="register-right">
                <div className="content">
                    <h1>Skill Scanner AI</h1>
                    <p className="tagline">
                        Resume where you left off
                    </p>

                    <p className="description">
                        Practice makes perfect. Log back in to review your past answers and generate new interview scenarios.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;