import React from 'react'
import {Cards }from './cards'
import Graph from './Graph'
import UsageRadar from './UsageRadar'
import Table from './table'

const Card = () => {
  return (
    <div className='grid  overflow-hidden grid-cols-12  px-4 gap-3'>
      <Cards />
      <Graph />
      <UsageRadar />
      <Table />
    </div>
  )
}

export default Card
