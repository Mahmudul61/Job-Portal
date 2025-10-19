import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../Pages/Home/Home";
import Register from "../Pages/Register/Register";
import SignIn from "../Pages/SignIn.jsx/SignIn";
import ApplyCard from "../Pages/HotJobs/ApplyCard";
import JobApplay from "../ApplyJobs/JobApplay";
import PrivateRoute from "../Auth/PrivateRoute";
import MyApplications from "../myApplication/MyApplications";
import AddJob from "../AddJob/AddJob";
import MyPostedJOb from "../Mypostedjob/MyPostedJOb";

const router = createBrowserRouter([
    {
        path:"/",
       Component: RootLayout,
       children:[
        {
            index: true,
            Component: Home
        },{
            path:'Reg',
            Component: Register
        },
        {
            path:'Sign',
            Component: SignIn
        },{
            path:'jobs/:id',
            Component: ApplyCard,
            loader: ({params}) => fetch(`http://localhost:3000/jobs/${params.id}`)
        },
        {
            path:'jobApplay/:id',
            // Component: JobApplay
            element: <PrivateRoute> <JobApplay></JobApplay> </PrivateRoute>
        },
        {
            path:'myapp',
            // Component: MyApplications
            element: <PrivateRoute> <MyApplications></MyApplications> </PrivateRoute>
        },{
            path:'Addjob',
            element: <PrivateRoute> <AddJob></AddJob> </PrivateRoute>
        },{
            path:'mypostjob',
            element: <PrivateRoute> <MyPostedJOb></MyPostedJOb> </PrivateRoute>
        }
       ]
    }
])

export default router