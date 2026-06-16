import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {

    //& General Method

    // const [data , setData] = useState([])

    // useEffect(() => {
    //     fetch("https://api.github.com/users/prashantsingh4056").then((res) => res.json()).then((data) => setData(data))
    // } , [])

    //& Advanced method

    const data = useLoaderData();

  return (
    <div className='text-center m-4 bg-gray-400 text-white p-4 text-3xl'>
        Github followers : {data.followers}
        <img src={data.avatar_url} width={300} alt="" />
    </div>
  )
}

export default Github


export const githubInfoLoader = async () => {
   const response = await fetch("https://api.github.com/users/prashantsingh4056")
   return response.json()
}