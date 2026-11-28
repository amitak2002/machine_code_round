import { useCallback, useEffect, useRef, useState } from 'react'

import './App.css'
import axios from 'axios'

function App() {

  //states 
  const [ search, setSearch] = useState<string>("")
  const [debounceSearch , setDebounceSearch] = useState<string>("")
  const [data , setData] = useState<Array<{id : string , name : string}>>([])
  const [showSearchList , setShowSearchList] = useState<boolean>(false)
  const [cacheValue , setCacheValue] = useState({})

  //refs  
  const fetchingRef = useRef<boolean | null>(null)
  //api calls
  const fetchSearch = useCallback(async() => {
    if (fetchingRef.current == true) return;
    try {
      fetchingRef.current = true
      const data:any = await axios(`https://dummyjson.com/recipes/search?q=${search}&limit=${10}`)
      if (!debounceSearch) return;
      setData(data?.data?.recipes)
      console.log("cachek is called")
      setCacheValue((prev) => ({...prev , [debounceSearch] : data?.data?.recipes}))
    } catch (error) {
      fetchingRef.current = false
    }
    finally {
      fetchingRef.current = false
    }
  },[debounceSearch])

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setDebounceSearch(search)
    },500)
    return () => clearTimeout(timeOut)
  },[search])

  useEffect(() => {
    if (fetchingRef.current == true) return;
    if (cacheValue.hasOwnProperty(debounceSearch)) {
      setData(cacheValue[debounceSearch])
      return;
    }
    if (!debounceSearch) {
      setData([])
    }
    fetchSearch()
  },[fetchSearch])

 return (
  <div>
    <div className='main-input-div'>
    <input 
      type='text'
      name='search'
      onChange={(e) => setSearch(e.target.value)}
      className='search-input'
      value={search}
      // onClick={() => setShowSearchList(true)}
      onFocus={() => setShowSearchList(true)}
      onBlur={() => setShowSearchList(false)}
    />
  </div>
  <div className="output-div"  
    onClick={() => {
      console.log("onclick searchlist is : ",showSearchList)
     
      // setShowSearchList(prev => !prev)
    }}
  >  
    {showSearchList && (
      <div className='output-sub-div'>
    {data?.map((item) => (
      <div key={item?.id} className='item-style'
        onClick={() => setSearch(item?.name)}
      >
        <h2>{item?.name}</h2>
      </div>
    ))}
    </div>
    )}
  </div>
  </div>
 )
}

export default App
