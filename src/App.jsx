import React from 'react'
import SlideBar from './components/SlideBar/SlideBar'
import Dashboard from './components/DashBoard/Dashboard'

const App = () => {
  return (
    <div className='grid gap-4 p-4 grid-cols-[200px_1fr] '>
      <SlideBar /> 
      <Dashboard />
    </div>
  )
}

export default App
