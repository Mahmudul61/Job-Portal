import React from 'react';
import { Link, useLoaderData } from 'react-router';

const ApplyCard = () => {
    const loder = useLoaderData()
    // console.log(loder);
    const {title, company,_id} = loder
    
    return (
        <div>
            <h1 className='text-4xl'>{title}</h1>
            <p>{company}</p>
                <Link to={`/jobApplay/${_id}`}>
            <button className='btn bg-accent' >Apply Now</button>
                </Link>
        </div>
    );
};

export default ApplyCard;