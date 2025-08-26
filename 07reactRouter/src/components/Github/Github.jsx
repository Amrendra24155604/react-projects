import React, { useEffect,useState } from 'react'
import { useLoaderData } from 'react-router-dom'
function Github() {
    // const [data,setData] = useState([])
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/Amrendra24155604')
    //     .then((res)=>res.json())
    //     .then((data)=>{
    //     console.log(data)
    //     setData(data)
    // })
    // })
    const data = useLoaderData()
    return (
           
        <div className='bg-gray-600 max-w-7xl mx-auto text-white justify-center items-center flex flex-col text-3xl py-4'>Github followers: {data.followers}
        <img className='rounded-xl mt-10 p-4 bg-black border-4 border-black' src={data.avatar_url} alt="Github avatar" width={300} />
        </div>
        
    )
}

export default Github

export const githubInfoLoader= async () => {
    const response = await fetch("https://api.github.com/users/Amrendra24155604")
    return response.json()
}