import React from 'react'

import Hero from '../components/hero'
import OptimizationProtocol from '../components/OptimizationProtocol'
import SystemCapabilities from '../components/SystemCapabilities'
import ProgressBar from '../components/ProgressBar'



const Home = () => {
  return (
    <>
   
    <Hero />
    <OptimizationProtocol />
    <SystemCapabilities />
    <ProgressBar value={90} />

    </>
  )
}

export default Home