// import React from 'react';
// import { NavLink } from 'react-router';

// const JobsCard = ({jobcard}) => {
//     const { title , location,requirements , description , company,company_logo ,salaryRange ,_id } = jobcard
//     return (
//         <div>
//             <div className="card bg-base-100 w-72 shadow-sm">
//  <div className='flex  justify-center items-center gap-3'>
//      <figure>
//     <img
//       src={company_logo}
//       alt="Shoes" />
//   </figure>
//   <div>
//     <h1 className='text-2xl'>{company}</h1>
//     <p>{location}</p>
//   </div>
//  </div>
//   <div className="card-body">
//     <h2 className="card-title">
//         {title}
//       <div className="badge badge-secondary">NEW</div>
//     </h2>
//     <p>Salery : {salaryRange.min} -  
//         {salaryRange.max} BDT </p>
//     <p>{description}</p>
//     <div className="card-actions justify-end">
//        <div >
//          {
//             requirements.map(skils =>       <div className="badge badge-outline">{skils}</div>
//  )
//         }
//        </div>
//         <NavLink to={`/jobs/${_id}`}>
//                    <button className='btn' >View detels</button>
//         </NavLink>
//     </div>
//   </div>
// </div>
//         </div>
//     );
// };

// export default JobsCard;


import React from 'react';
import { NavLink } from 'react-router';

const JobsCard = ({ jobcard }) => {
  const { title, location, requirements, description, dateline, company, company_logo, salaryRange, _id } = jobcard;

  return (
    <div>
      <div className="card bg-base-100 w-72 shadow-sm">
        <div className='flex justify-center items-center gap-3'>
          <figure>
            <img src={company_logo} alt="Company Logo" />
          </figure>
          <div>
            <h1 className='text-2xl'>{company}</h1>
            <p>{location}</p>
          </div>
        </div>
        <div className="card-body">
          <h2 className="card-title">
            {title}
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <p>
            Salary : {salaryRange?.min} - {salaryRange?.max} {salaryRange?.currency}
          </p>
          <p>{description}</p>
          <p>{dateline}</p>
          <div className="card-actions justify-end">
            <div>
              {requirements?.map((skill, i) => (
                <div key={i} className="badge badge-outline">{skill}</div>
              ))}
            </div>
            <NavLink to={`/jobs/${_id}`}>
              <button className='btn'>View details</button>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsCard;
