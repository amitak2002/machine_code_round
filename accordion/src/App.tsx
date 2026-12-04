import React from 'react'
import {accordionData} from './constant'
function App() {

  const data = accordionData
  console.log("data", data)

  const [activeIndex , setActiveIndex] = React.useState<number | null>(null)

  const Accordion:React.FC<{ title: string; data: string[]; index: number; onPress: (index: number) => void }> = ({ title, data, index, onPress }) => {
    return <div className="accordion-main-div">
      <h2 onClick={() => onPress(index)}>{title}</h2>
      {index === activeIndex &&
      (
        <div className="accordion-content">
        {data.map((item, index) => (
          <p key={index}>
            {item}
          </p>
        ))}
      </div>
      )
    }
    </div>
  }

  return (
  <div className="main-div">
    {data.map((item, index) => (
     <>
      <div style={{width:"100%" , display:"flex", justifyContent:"center" , alignItems:"center" , border: "1px solid black"}}>
        <Accordion key={index} title={item.title} data={item.data} index={index} onPress={(idx) => setActiveIndex((prev) => prev === idx ? null : idx)}/>
      </div>
     </>
    ))}
  </div>
  )
}

export default App
