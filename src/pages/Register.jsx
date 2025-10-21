import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
    const { createUser, setUser, updateUser } = use(AuthContext)
    const [nameError, setNameError] = useState("")
    const navigate =useNavigate()

    const handleRegister = (e) => {
        e.preventDefault();
        console.log(e.target);
        const form = e.target;
        const name = form.name.value;
        if (name.length < 5) {
            setNameError("Name should be more than 5 character")
        }
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        console.log({ name, photo, email, password })
        createUser(email, password)
            .then(result => {
                const user = result.user;
                // console.log(user)
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {

                        setUser({...user,displayName: name, photoURL: photo} )
                        navigate("/")
                    })
                    .catch((error) => {
                      console.log(error)
                      setUser(user)
                    });
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                toast(errorMessage, errorCode)
            });

    }
    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <form onSubmit={handleRegister} className="card-body">
                    <h2 className='text-2xl font-semibold text-center'>Register your account</h2>
                    <fieldset className="fieldset">
                        {/* User name  */}
                        <label className="label">Your Name</label>
                        <input
                            type="text"
                            name='name'
                            className="input"
                            placeholder="Enter your name"
                            required
                        />
                        {nameError && <p className='text-xs text-error'>{nameError}</p>}
                        {/* Photo url */}
                        <label className="label">Photo URL</label>
                        <input
                            type="text"
                            name='photo'
                            className="input"
                            placeholder="Enter your Photo url"
                            required
                        />

                        {/* Email  */}
                        <label className="label">Email</label>
                        <input
                            type="email"
                            name='email'
                            className="input"
                            placeholder="Email"
                            required
                        />
                        {/* password  */}
                        <label className="label">Password</label>
                        <input
                            type="password"
                            name='password'
                            className="input"
                            placeholder="Password"
                            required
                        />

                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        <p className='text-center font-semibold'>Already Have An Account ? <Link className='text-secondary' to="/auth/login">Login</Link></p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Register;