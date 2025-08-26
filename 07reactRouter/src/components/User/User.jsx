import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {id} = useParams()
    return (
        <>
        <div className='max-w-7xl mx-auto px-4 bg-gray-600 text-white text-3xl py-5 text-center'>User: {id}</div>
        </>
    )
}

export default User
