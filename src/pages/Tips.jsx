import React from 'react'
import {tipsData}from '../constant/data.js';
import TipsCard from '../components/TipsCard';
import Container from '../components/Container';

export default function Tips() {
  return (
    <div className="py-10 md:py-24">
      <Container>
    <div className="flex flex-col gap-5 items-center ">
      {
        tipsData.map((tips)=>{
          return  <TipsCard key={tips.id} tips={tips}/>
        })
      }
    
    </div>
    </Container>
    </div>
   
  )
}
