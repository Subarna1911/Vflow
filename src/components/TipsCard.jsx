import React from 'react'


const TipsCard = ({tips}) => {
  return (
    <div>
            <div className="shadow-xl  cursor-pointer 0rounded-2xl px-6 py-4 w-full bg-white flex items-center justify-center gap-3"> 
                 <img src={tips.logo} alt="logo" />
                <div>
                    <h2>{tips.title}</h2>
                    <p>{tips.desc}</p>
                </div>   
            </div>

        
      
    </div>
  )
}

export default TipsCard
