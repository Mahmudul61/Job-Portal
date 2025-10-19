import React from 'react';
import UseAuth from '../hooks/UseAuth';
import axios from 'axios';
import Swal from 'sweetalert2';

const AddJob = () => {
    const {user} = UseAuth()
 const handelAddAJob = (e) => {
    e.preventDefault();
    const form = e.target;  // ✅ e.target ব্যবহার করো
    const formdata = new FormData(form);
    const data = Object.fromEntries(formdata.entries()); // ✅ Object.fromEntries ব্যবহার করো
    // console.log(data);
    const {min , max ,currency, ...newJob }= data;
         newJob.salaryrange ={min, max , currency}
    //  newJob.salaryrange.min
    //  newJob.salaryrange.max
    //  newJob.salaryrange.currency


    const requrementsStrings = newJob.req;
    const requirementsdurty = requrementsStrings.split(',');
    const requirementsCline = requirementsdurty.map(req => req.trim());
    newJob.req = requirementsCline
    newJob.status='active'
    // console.log(requirementsCline ,requirementsdurty);
    

    console.log(newJob);
    
    axios.post('http://localhost:3000/jobs',newJob).then( res => {
            console.log(res);
             if(res.data.insertedId)
            Swal.fire({
  title: "Your job is inserted!",
  icon: "success",
  draggable: true
});
},)
    .then( error =>{
        console.log(error);
        
    })
};

    return (
        <div>
            <h1 className='text-4xl text-center my-5' >Please Add to Job</h1>
            <div className='mx-auto w-11/12'>
                <form onSubmit={handelAddAJob} className=' justify-center items-center my-10  ' >
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4 text-2xl">
                        <legend className="fieldset-legend">Page details</legend>

                        <label className="label">Title</label>
                        <input type="text" name='title' className="input w-full" placeholder="job title" />

                        <label className="label">company</label>
                        <input type="text" name='company' className=" w-full input" placeholder="Company Name" />
                        
                         <label className="label">Loaction</label>
                        <input type="text" name='location' className=" w-full input" placeholder="Location Name" />

                         <label className="label">Company Logo</label>
                        <input type="text" name='company_logo' className="input w-full" placeholder="company logo" />
                               <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border  text-2xl p-4">
                        <legend className="fieldset-legend"> job type</legend>

                        <div className="filter ">
  <input className="btn filter-reset w-full"  type="radio" name="job type" aria-label="All"/>
  <input className="btn" type="radio" value= "on-site" name="job type" aria-label="On-site"/>
  <input className="btn" type="radio" value="Hybride" name="job type" aria-label="Hybride"/>
  <input className="btn" type="radio" value="remote" name="job type" aria-label="remote"/>
</div>
                    </fieldset>
                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border  text-2xl p-4">
                        <legend className="fieldset-legend"> job category</legend>

                    <select defaultValue="Pick a color" name='job-category' className="select w-full">
                      <option disabled={true}> Job-Category</option>
                      <option>Engineering</option>
                      <option>Finance</option>
                      <option>Marketing</option>
                    </select>
                    </fieldset>
                       <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border  p-4">
                        <legend className="fieldset-legend"> Application dateline</legend>

                        <input type="date" name='dateline' className="input w-full" placeholder="dateline " />

                        
                        
                      
                               </fieldset>
                      <fieldset className="fieldset  text-2xl bg-base-200 border-base-300 rounded-box w-full border p-4">
                        <legend className="fieldset-legend">Salary</legend>
                            
                   <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
<div className='grid grid-cols-1 gap-5 lg:grid-cols-3'>
    
<div>
      <label className="label  text-2xl">Minimum salary</label>
  <input type="text" name='min' className="input w-full" placeholder="Main-salary" />
</div>

<div>
      <label className="label  text-2xl">Maximum salary</label>
  <input type="text" name='max' className="input  w-full" placeholder="Maximum-salary" />
</div>

<div>
      <label className="label  text-2xl">Currency</label>
  <select defaultValue="select a currency" name='currency' className="select  w-full">
                      <option >select a currency</option>
                      <option>BDT</option>
                      <option>USD</option>
                      <option>URO</option>
                      <option>RUPI</option>
                    </select>
</div>
</div>
</fieldset>

                    {/* job description */}
                   <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border  text-2xl p-4">
                        <legend className="fieldset-legend">job description</legend>
                            <textarea placeholder="Bio" name='job-description' rows={10} className="textarea textarea-xs w-full"></textarea>

</fieldset>
                        
                          {/* Requrements */}
                   <fieldset className="fieldset  text-2xl bg-base-200 border-base-300 rounded-box w-full border p-4">
                        <legend className="fieldset-legend">Requirements</legend>
                            <textarea placeholder="requirements (by coma)" name='req'rows={10} className="textarea w-full"></textarea>

</fieldset>
   <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border  p-4">
                        <legend className="fieldset-legend"> H_R related info</legend>

                        <label className="label">HR Name</label>
                        <input type="text" name='Name' className="input w-full" placeholder="HR_Name " />

                        <label className="label">HR_Email</label>
                        <input type="email" name='email' defaultValue={user.email} className="input w-full" placeholder=" Email" />
                        
                      
                               </fieldset>
                               </fieldset>
                    </fieldset>
                       
                       {/*  */}
                  
                       
                        

                    <input type="submit" value='Add Job' className='btn w-full' />
                </form>
            </div>
        </div>
    );
};

export default AddJob;