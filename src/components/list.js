import React, { useState } from 'react'
import axios from 'axios'

function List() {
  
  return (
    <div>
        <h1>User Data</h1>
        <table className="user-table">
        <thead>
          <tr>
            <th>ID </th>
            <th >Name </th>
            <th>Address (City & Zipcode)</th>
            <th>Company ID</th>
            <th>Company Name</th>
          </tr>
        </thead>
        <tbody>
          
            <tr className="">
              <td>1</td>
              <td>Name</td>
              <td>Address</td>
              <td>ID</td>
              <td>Company name</td>
            </tr>
        
        </tbody>
      </table>
    </div>
  )
}

export default List