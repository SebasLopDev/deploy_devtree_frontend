import { createBrowserRouter, Navigate } from 'react-router-dom'
import LoginView from './views/LoginView'
import RegisterView from './views/RegisterView'
import AuthLayout from './layouts/AuthLayout'
import AppLayout from './layouts/AppLayout'
import LinkTreeView from './views/LinkTreeView'
import ProfileView from './views/ProfileView'
import HandleView from './views/HandleView'
import NotFoundView from './views/NotFoundView'
import HomeView from './views/HomeView'


export const router=createBrowserRouter([
  {

    path:'/auth',
          element: <AuthLayout/>,          
          children:[
              {
                index: true,
                element: <Navigate to="login" replace />
              },
              {
                  path:'login',
                  element:<LoginView/>
              },
              {
                  path:'register',
                  element:<RegisterView/>
              }
            ]    
                
              
  },
  {
    path:'/admin',
          element:<AppLayout/>,
            children:[
              {
                index:true,
                element:<LinkTreeView/>
                  
              },
              {
                path:'profile',
                element:<ProfileView/>
              }
            ]
  },
  {
    path:'/:handle',
          element:<AuthLayout/>,
          children:[
            {
              index:true,
              element:<HandleView/>
            }
          ]

  },
  {
    path:'/',
          element:<HomeView/>          
  },
  {
    path:'/404',
          element:<AuthLayout/>,
          children:[
            {
              index:true,
              element:<NotFoundView/>
            }
          ]
  }

  
])
