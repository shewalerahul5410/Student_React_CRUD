import React from 'react'
import { useParams } from 'react-router-dom'

export default function User() {

    let info=useParams();
  return (
    <div>
        <h1>Welcome User....you enter the id :- {info.id} and my name is - : {info.name}</h1>
    </div>
  )
}
