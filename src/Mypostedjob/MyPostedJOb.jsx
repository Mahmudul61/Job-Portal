import React from 'react';
import UseAuth from '../hooks/UseAuth';
import { Suspense } from 'react';
import JobList from '../JobList/JobList';
import { jobsCreatedByPromice } from '../JobsApi';

const MyPostedJOb = () => {
    const {user} =UseAuth()
    return (
        <div>
            <h1>My Posted job : </h1>
            <Suspense  >
      <JobList jobsCreatedByPromice={jobsCreatedByPromice(user.email)}>
      </JobList>
            </Suspense>
        </div>
    );
};

export default MyPostedJOb;