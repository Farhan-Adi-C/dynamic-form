 
import { Route, Routes } from 'react-router-dom'
import "./assets/css/bootstrap.min.css"
import "./assets/css/bootstrap.css"
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import FormPage from './pages/FormPage'
import CreateForm from './pages/CreateForm'
import AddQuestion from './pages/AddQuestion'
import HomePage from './pages/HomePage'
import ResponsePage from './pages/ResponsePage'
import AllResponsesPage from './pages/AllResponse'
import DetailResponsePage from './pages/DetailResponse'

function App() {
 

  return (
    <>
     <Routes>
        <Route path='/' element={<DashboardPage />}></Route>
        <Route path='/login' element={<LoginPage />}></Route>
        <Route path='/form' element={<FormPage />}></Route>
        <Route path='/form/create' element={<CreateForm />}></Route>
        <Route path='/form/add-question/:slug' element={<AddQuestion />}></Route>
        <Route path='/home' element={<HomePage />}></Route>
        <Route path='/response/:slug' element={<ResponsePage />}></Route>
        <Route path='/all-response' element={<AllResponsesPage />}></Route>
        <Route path='/responses/:id' element={<DetailResponsePage />}></Route>
     </Routes>
    </>
  )
}

export default App
