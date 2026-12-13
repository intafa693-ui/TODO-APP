import { createContext, useState } from "react"

export const userData=  createContext()
const UserContext = ({children}) => {
    const [data, setData] = useState(null)
  return (
    <userData.Provider value={{data,setData}} >
      {children}
    </userData.Provider>
  )
}

export default UserContext
