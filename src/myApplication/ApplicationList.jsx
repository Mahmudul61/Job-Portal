import React, { use } from 'react';
import JobApplicationsRow from './JobApplicationsRow';
// import { myApplications } from '../API/ApplicatuinsApi';

const ApplicationList = ({ myApplications }) => {
  const applicaion = use(myApplications)

  return (
    <div>
      <h1>Job Applay COunter : {applicaion.length} </h1>

      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>
               #
              </th>
              <th>Name</th>
              <th>Job</th>
              <th>Favorite Color</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {
              applicaion.map( (apl,index)=> <JobApplicationsRow index={index} apl={apl} key={apl._id} > </JobApplicationsRow> )
            }
           

          
          </tbody>
         
        </table>
      </div>
    </div>
  );
};

export default ApplicationList;

// import React, { useEffect, useState } from "react";

// const ApplicationList = ({ myApplications }) => {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     async function loadData() {
//       try {
//         console.log("myApplications before await:", myApplications);
//         const data = await myApplications; // এখানে Promise resolve করলাম
//         console.log("Resolved data:", data);
//         setApplications(Array.isArray(data) ? data : []); // array না হলে empty রাখো
//       } catch (error) {
//         console.error("Failed to load applications", error);
//       }
//     }

//     if (myApplications) {
//       loadData();
//     }
//   }, [myApplications]);

//   console.log("Applications state:", applications);

//   return (
//     <div>
//       <h1>Job Apply Counter: {applications?.length ?? 0}</h1>
//       <ul>
//         {applications?.map((app, index) => (
//           <li key={index}>{app?.title ?? "No title"}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ApplicationList;
