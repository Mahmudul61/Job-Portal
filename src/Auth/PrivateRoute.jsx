import React, { use } from 'react';
import { Authcontext } from './AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
            const {user} = use(Authcontext)
            const location = useLocation()
            console.log(location);
            
            if(!user){
             return   <Navigate to='/Sign' state={location.pathname} ></Navigate>
            }
    return children
};

export default PrivateRoute;