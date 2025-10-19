import React, { use } from 'react';
import { NavLink } from 'react-router';
import { Authcontext } from '../../Auth/AuthContext';

const Navbar = () => {
  const {user,SignOut} = use(Authcontext)
    const link = <>
    <li className='mr-10' > <NavLink to='/' >Home</NavLink> </li>
    <li className='mr-10' ><NavLink to='' >About</NavLink> </li>
    <li className='mr-10' ><NavLink to='' >Service</NavLink> </li>
    {
      user? <> <li className='mr-10' ><NavLink to='myapp' >My Applications</NavLink> </li>
</> : ''
    }
    
    {
        user? <> <li className='mr-10' ><NavLink to='Addjob' >Add to Job</NavLink> </li>
</> : ''
    }
  
    {
        user? <> <li className='mr-10' ><NavLink to='mypostjob' >MY Post Job</NavLink> </li>
</> : ''
    }
    </>

    const handelsignout = () =>{
        SignOut().then(res => {
          console.log(res);
          
        }).catch( error => {
          console.log(error);
          
        })
    }
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
     {
        link
     }
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {
        link
     }
    </ul>
  </div>
  <div className="navbar-end gap-6">
    {/* <a className="btn">Button</a> */}
  
    {
      user? <div>
        <button onClick={handelsignout} className='btn '>Sign Out</button>
    
      </div>: <div className=' flex justify-center gap-5 items-center '>
  <NavLink to='Reg' >
        <button className='btn '>Register</button>
    </NavLink>
    <NavLink to='Sign' >
        <button className='btn '>Sign IN</button>
    </NavLink>
      </div>
    }
   
  </div>
</div>
        </div>
    );
};

export default Navbar;