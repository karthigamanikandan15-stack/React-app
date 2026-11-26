import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Login.css";

let data = { "username": "karthiga", "pswd": "1530" }


const Login = () => {

    const [userData, setUserData] = useState({ username: "", pswd: "", email: "", agree: false, file: null });
    const [message, setMessage] = useState("")
    const navigate = useNavigate();

    const authentication = (data, currentData) => {
        console.log(data, currentData)
        if (data.username == currentData.username && data.pswd == currentData.pswd) {
            return true
        }
        else {
            return false
        }
    }

    const onSubmitHandler = (event) => {
        event.preventDefault();
        if (userData.username === "" || userData.pswd === "") {
            setMessage("Please must Fill the Data")
        } else {
            let result = authentication(data, userData);
            if (result) {
                // window.location.href = "/home";
                navigate("/home");
            } else {
                setMessage("Invalid Details");
            }
        }

    }

    const onChange_ = (event) => {
        console.log(event.target.type)
        if (event.target.type === "checkbox") {
            setUserData({ ...userData, "agree": event.target.checked })
        } else if (event.target.type === "file") {
            setUserData({ ...userData, "file": event.target.files[0] })
        } else {
            setUserData((prev) => {
                return { ...prev, [event.target.name]: event.target.value }
            })
        }

    }

    return (
        <>
            <div id="Form">
                <h1 className='bg-info p-3'>Registration Form</h1>
                <form action="" onSubmit={onSubmitHandler} >
                    <div className="mb-3 mt-3">
                        <label htmlFor="email" className="form-label">Username:</label>
                        <input
                            type="text"
                            className="form-control"
                            id="username"
                            placeholder="Enter Username"
                            name="username"
                            value={userData.username}
                            onChange={onChange_}

                        />
                    </div>
                    <div className="mb-3 mt-3">
                        <label htmlFor="email" className="form-label">Email:</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            placeholder="Enter email"
                            name="email"
                            value={userData.email}
                            onChange={onChange_}

                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="pwd" className="form-label">Password:</label>
                        <input
                            type="password"
                            className="form-control"
                            id="pwd"
                            placeholder="Enter password"
                            name="pswd"
                            value={userData.pswd}
                            onChange={onChange_}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="file" className="form-label">Upload File:</label>
                        <input
                            type="file"
                            className="form-control"
                            id="file"
                            name="file"
                            onChange={onChange_}
                        />
                    </div>
                    <div className="checkbox">
                        <label className='mb-2'>
                            <input type="checkbox"
                                className='p3'
                                name="agree"
                                checked={userData.agree}
                                onChange={onChange_}
                            />
                            Remember me
                            {userData.agree ?
                                <span className="mx-3 badge bg-success">Agreed</span>
                                :
                                <span className="mx-3 badge bg-danger">Not Agreed</span>
                            }
                        </label>
                    </div>



                    <button type="submit" className="btn btn-primary">Submit</button>
                    {message && <div className="alert alert-danger alert-dismissible">
                        <button
                            type="button"
                            className="btn-close"
                            onClick={() => setMessage("")}
                        ></button>
                        <strong>Error !</strong> {message}
                    </div>}
                </form>
            </div>
        </>
    )
}

export default Login;