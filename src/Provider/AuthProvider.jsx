import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import app from '../Firebase/Firebase.init';

const auth = getAuth(app);
const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading,setloading]=useState(true)

    console.log(loading,user)

    const createUser = (email, password) => {
        setloading(true)
        return createUserWithEmailAndPassword(auth, email, password)

    }

    const updateUser = (updatedData) =>{
        return updateProfile(auth.currentUser ,updatedData)

    }


    const signIn =(email,password) =>{
         setloading(true)
        return signInWithEmailAndPassword(auth,email,password)

    }


    const logout = () => {
        return signOut(auth)
    }


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setloading(false)
        })
        return () => {
            unsubscribe()
        }
    }, [])


    const authData = {
        user,
        setUser,
        createUser,
        logout,
        signIn,
        loading,
        setloading,
        updateUser
    }
    return <AuthContext value={authData}>

        {children}
    </AuthContext>
        ;
};

export default AuthProvider;