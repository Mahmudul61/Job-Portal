import React, { Suspense } from 'react';
import ApplicationState from './ApplicationState';
import ApplicationList from './ApplicationList';
import UseAuth from '../hooks/UseAuth';
import { myApplications } from '../API/ApplicatuinsApi';
// import { myApplications } from '../API/ApplicatuinsApi';
// import { h1 } from 'motion/react-client';


const MyApplications = () => {
    const {user} = UseAuth()
    return (
        <div>
            <ApplicationState></ApplicationState>
            <Suspense fallback={ <h1>Loading</h1> }>
                <ApplicationList myApplications={myApplications(user.email)} ></ApplicationList>
            </Suspense>
        </div>
    );
};

export default MyApplications;