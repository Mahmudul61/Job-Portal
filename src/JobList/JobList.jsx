import React, { use } from 'react';

const JobList = ({jobsCreatedByPromice}) => {
    const jobs = use(jobsCreatedByPromice)
    return (
        <div>
         <h2 className="text-2xl">Jobs created by you: {jobs.length} </h2>
        </div>
    );
};

export default JobList;
