import React, { Children, useEffect, useState } from 'react';
import { Authcontext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import axios from 'axios';

const AuthProvider = ({children}) => {

    const provider = new GoogleAuthProvider()
    const [user ,setUser] = useState(null)
    const [loding , setLoding] = useState(true)
    const createUsers = (email ,pass) =>{
        setLoding(true)
        return createUserWithEmailAndPassword(auth, email, pass)
    } 

    const signIn = (email, pass) =>{
                setLoding(true)

        return signInWithEmailAndPassword(auth ,email, pass)
    } 

    const googleuser = () =>{
                setLoding(true)

        return signInWithPopup(auth, provider)
    }

    const SignOut = () =>{
            return signOut(auth)
    }

    useEffect(() => {
        const unsucrive = onAuthStateChanged(auth , currentuser =>{
            setUser(currentuser)
                    setLoding(false)
                    if(currentuser?.email){
                        const userdata = {email: currentuser.email};
                        axios.post('http://localhost:3000/jwt',userdata ,{
                            withCredentials: true
                        })
                        
                        .then(res => {
                            console.log(res.data);
                            
                        }).catch(error =>{
                            console.log(error);
                            
                        })                    }
                console.log('user in the auth satte change', currentuser);
                
        })
        return () =>{
            unsucrive
        }
    }, [])
    const userInfo ={
        user,
        loding,
        setLoding,
        setUser,
       createUsers,
       signIn,
       googleuser,
       SignOut
    }
    return (
       <Authcontext value={userInfo}>
      {children}
       </Authcontext>
    );
};

export default AuthProvider;