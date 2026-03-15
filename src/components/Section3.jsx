import React from 'react'
import Container from '../components/Container';
import StackCard from '../components/StackCard';
import MiniButton from '../components/MiniButton';

export default function Section3() {
  return (
    <div className="py-16 md:py-10">
         <Container>
           <div className="relative flex flex-col items-center">
             <StackCard className="bg-primary-soft absolute top-0 z-0 w-full" />
             <StackCard className="bg-primary absolute top-10 z-10 w-full" />
             <StackCard className="bg-primary-deep absolute top-15 z-20 w-full drop-shadow-md" />
             <StackCard className="bg-surface-bg relative mt-20 z-30 w-full drop-shadow-lg">
   
               <div className='flex flex-col items-center space-y-4 md:py-8 py-2 mt-16'>
                  <MiniButton className="bg-mainbg text-secondary-light">Women's Best Friend</MiniButton>
                 <h1 className='md:text-8xl text-4xl font-bold'>Welcome To V-FLOW</h1>
                 <p className=' font-semibold text-md font-body'>Your PCOs aware cyle companion.</p>
               </div>
   
             </StackCard>
   
           </div>
         </Container>
       </div>
   
  )
}
