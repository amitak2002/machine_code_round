import { useCallback, useEffect, useState } from "react"
import './App.css'
import axios from "axios"



function App() {
  const [page , setPage] = useState<number>(1)
  const [searchStr , setSearchStr] = useState<string>("")
  const [debounceSearch , setDebounceSearch] = useState<string>("")
  const [products , setProducts] = useState<Array<{id : number , brand : string , thumbnail : string}>>([])
  const [searchData , setSearchData] = useState<Array<{id : number , brand : string , thumbnail : string}>>([])

  const fetchData = useCallback(async() => {
    try {
      console.log("api is called")
      const response = await axios(`https://dummyjson.com/products?limit=${100}&skip=${page}`)
      setProducts(response?.data?.products ?? [])
    } catch (error) {
      console.error("error when fetching data : ",error)
    }
  },[page])
  useEffect(() => {
    fetchData()
  },[fetchData])


  const searchProducts = useCallback(async() => {
    try {
      const response = await axios(`https://dummyjson.com/products/search?q=${debounceSearch}&skip=${page}`)
      setSearchData(response?.data?.products ?? [])
    } catch (error) {
      console.error("error after calling searching api : ",error)
    }
  },[debounceSearch])

  useEffect(() => {
    if (!debounceSearch) return;
    searchProducts()
  },[searchProducts])

  useEffect(() => {
    if (!searchStr) return;
    const timeout = setTimeout(() => {
      setDebounceSearch(searchStr)
    },500)

    return () => clearTimeout(timeout)
  },[searchStr])



  return (
    <div>
      {/* <button onClick={() => setPage(prev => prev + 1)}>fetch</button> */}
      <input 
        type="text"
        onChange={(e) => {
          setSearchStr(e.target.value)
        }}
        className="input-field"
      />
      {!searchStr && (
        <div className="container-prod">
        {products?.map((prod) => (
          <div key={prod.id} className="prod-card">
            <h1>{prod?.brand ?? "N/A"}</h1>
            <img 
              src={prod?.thumbnail}
              alt="image"
            />
          </div>
        ))}
      </div>
      )}
      {(searchStr && searchData?.length > 0) ? (
        <div className="container-prod">
        {searchData?.map((prod) => (
          <div key={prod.id} className="prod-card">
            <h1>{prod?.brand ?? "N/A"}</h1>
            <img 
              src={prod?.thumbnail}
              alt="image"
            />
          </div>
        ))}
      </div>
      ) : (
        <h1>No items found</h1>
      )}
    </div>
  )
}

export default App
