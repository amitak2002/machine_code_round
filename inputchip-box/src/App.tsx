
import { useState } from 'react'
import './App.css'



function App() {

  const [inputData , setInputData] = useState<Array<string>>([])
  const [inputText , setInputText] = useState<string>("")

  const handleDeleteInputChip = (text:string) => {
    setInputData((prev) => prev.filter((data) => data != text))
  }
  
  return (
  <>
    <div className='main-container'>
      <form className='inputcontainer' onSubmit={(e) => {
        e.preventDefault()
        if (!inputText) return;
        setInputData((prev) => ([...prev , inputText].filter((_ , index) => prev.indexOf(inputText) !== index)))
        setInputText("")
      }}>
        <label>input field</label>
        <input 
          className='input-field'
          onChange={(e:any) => {
            setInputText(e?.target?.value)
          }}
          value={inputText}
        />
      </form>
      <div className='chip-main-container'>
        {inputData.length > 0 && inputData.map((val, index) => (
          <div className='input-chip-box' key={index} onClick={() => handleDeleteInputChip(val)}>
            <h2>{val}</h2>
            <h2>x</h2>
          </div>
        ))}
      </div>
    </div>
  </>
  )
}

export default App
