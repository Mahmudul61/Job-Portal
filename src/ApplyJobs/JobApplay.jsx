import React from 'react';
import UseAuth from '../hooks/UseAuth';
 import { useParams } from 'react-router';
import axios from 'axios';

const JobApplay = () => {
    const {id : jobId} = useParams( )
    const {user} = UseAuth()
    console.log(jobId,user);
    
    const handelsend = e =>{
        e.preventDefault()
        const linkdine = e.target.LKD.value;
        const Github = e.target.GTB.value;
        const Resume = e.target.RSM.value;
        const userInformation = {linkdine, Github , Resume};
        console.log(userInformation);
        
          const application={
        jobId , 
        applicant: user.email,
            linkdine,
            Github,
            Resume
    }

    axios.post('http://localhost:3000/applications',application)
    .then(res =>{
        console.log(res.data);
        userInformation.reset()
        
    })
    .catch(error =>{
        console.log(error);
        
    })
    }
  
    return (
        <div className=''>
            <h1 className='text-4xl text-center'>Applay The Job</h1>
            <div className='flex justify-center items-center p-10 my-10'>
                <form onSubmit={handelsend}  action="form">

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">


  <label className="label">Linkdine Link</label>
  <input type="url" name='LKD' className="input" placeholder="Linkedin" />

  <label className="label">Github</label>
  <input type="url" name='GTB' className="input" placeholder=" Github Link " />

  <label className="label">Resume Link</label>
  <input type="url" name='RSM' className="input" placeholder="Resume Link" />

  <input type="submit" value='Send' className='btn' />
</fieldset>
                </form>
            </div>
        </div>
    );
};

export default JobApplay;