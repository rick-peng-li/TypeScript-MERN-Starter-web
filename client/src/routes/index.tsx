import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../layouts/RootLayout'
import Home from '../pages/Home'
import LogIn from '../pages/auth/LogIn'
import SignUp from '../pages/auth/SignUp'
import Consent from '../pages/auth/Consent'
import Profile from '../pages/user/Profile'
import Preferences from '../pages/user/Preferences'
import Security from '../pages/user/Security'
import ForgetPassword from '../pages/auth/ForgetPassword'
import Articles from '../pages/article/Articles'
import ArticleDetail from '../pages/article/ArticleDetail'
import CreateArticle from '../pages/article/CreateArticle'
import EditArticle from '../pages/article/EditArticle'
import Threads from '../pages/thread/Threads'
import ThreadDetail from '../pages/thread/ThreadDetail'
import CreateThread from '../pages/thread/CreateThread'
import Notifications from '../pages/Notifications'
import About from '../pages/About'
import ErrorPage from '../pages/ErrorPage'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'login', element: <LogIn /> },
        { path: 'signup', element: <SignUp /> },
        { path: 'consent', element: <Consent /> },
        { path: 'profile', element: <Profile /> },
        { path: 'preferences', element: <Preferences /> },
        { path: 'security', element: <Security /> },
        { path: 'forgetpassword', element: <ForgetPassword /> },
        { path: 'article', element: <Articles /> },
        { path: 'article/:id', element: <ArticleDetail /> },
        { path: 'article/create', element: <CreateArticle /> },
        { path: 'article/edit/:id', element: <EditArticle /> },
        { path: 'thread', element: <Threads /> },
        { path: 'thread/:id', element: <ThreadDetail /> },
        { path: 'thread/create', element: <CreateThread /> },
        { path: 'notifications', element: <Notifications /> },
        { path: 'about', element: <About /> },
        { path: '*', element: <ErrorPage /> },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  }
)

export default router