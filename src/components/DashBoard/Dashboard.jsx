import React from 'react'
import TopBar from "./TopBar"
import Card from './Card'

const Dashboard = () => {
  return (
    <div className='bg-white rounded-lg pb-4 shadow-sm  overflow-auto '>
     <TopBar />
     <Card />
    </div>
  )
}

export default Dashboard
