import React, { Suspense } from 'react';
import Banner from '../Banar/Banner';
import Hotjobs from '../HotJobs/Hotjobs';
// import { h1 } from 'motion/react-client';

const Home = () => {
    const jobpromice = fetch('http://localhost:3000/jobs').then(res => res.json())
    return (
        <div>
            <Banner> </Banner>
            <Suspense fallback={ <h1> Loagding..</h1> }>
             <Hotjobs jobpromice={jobpromice} ></Hotjobs>

            </Suspense>
        </div>
    );
};

export default Home;