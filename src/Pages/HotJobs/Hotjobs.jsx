import React, { use } from 'react';
import JobsCard from './JobsCard';

const Hotjobs = ({jobpromice}) => {
    const jobdata = use(jobpromice)
    console.log(jobdata);
    
    return (
        <div>
            <h1 className='text-5xl text-center my-10'>Today  New HotNews in jobs </h1>
            <div className='grid grid-cols-1 lg:grid-cols-4 gap-5'>
                {
                    jobdata.map( jobcard => <JobsCard key={jobcard._id}
                         jobcard={jobcard} ></JobsCard> )
                }
            </div>
        </div>
    );
};

export default Hotjobs;