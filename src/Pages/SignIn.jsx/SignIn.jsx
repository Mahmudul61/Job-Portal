import React, {  useContext } from 'react';
import sign from '../../assets/lottte/Login and Sign up.json'
import Lottie from 'lottie-react';
import { Authcontext } from '../../Auth/AuthContext';
import { useNavigate } from 'react-router';
const SignIn = () => {
    const { signIn,googleuser} = useContext(Authcontext)
    const navigate = useNavigate()
    const form = location.state || '/'
    const handelSign = (e) =>{
        e.preventDefault();
        const email = e.target.email.value;
        const pass = e.target.pass.value;
        const users = {email, pass}
        console.log( 'users', users);
        
         signIn (email ,pass).then(res => {
                    console.log(res);
                    
                }).catch(error =>{
                    console.log(error);
                    
                })

    }
        const handelgoogle = () =>{
          googleuser().then(result => {
            console.log(result);
            navigate(form)
            
          }).catch(error =>{
            console.log(error);
            
          })
        }
    return (
        <div>
              <div className='flex  justify-center items-center gap-5 my-20'>
        <div>
        <Lottie className='w-100' animationData={sign} loop={true} ></Lottie>
        </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl ">
        
      <div className="card-body">

        <form onSubmit={handelSign} className="form space-y-3">
            <h1 className='text-3xl text-center my-5'>Sign In  </h1>
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='pass' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4 w-full">SignIn</button>
        </form>
        <button
        onClick={handelgoogle}
        className="btn bg-white text-black border border-[#e5e5e5] mt-3 w-full flex items-center justify-center gap-2"
      >
        <svg
          aria-label="Google logo"
          width="16"
          height="16"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <g>
            <path d="m0 0H512V512H0" fill="#fff"></path>
            <path
              fill="#34a853"
              d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
            ></path>
            <path
              fill="#4285f4"
              d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
            ></path>
            <path
              fill="#fbbc02"
              d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
            ></path>
            <path
              fill="#ea4335"
              d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
            ></path>
          </g>
        </svg>
        Login with Google
      </button>
      </div>
    </div>
  </div>
        </div>
    );
};

export default SignIn;
