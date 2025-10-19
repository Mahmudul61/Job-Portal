import React, { use } from 'react';
import { Authcontext } from '../Auth/AuthContext';

const UseAuth = () => {
    const userinfo = use(Authcontext)
    return userinfo
}
export default UseAuth;