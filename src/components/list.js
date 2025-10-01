import React, { useEffect, useState } from 'react'
import axios from 'axios'

function List() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetchApi();
  }, []);
  const fetchApi=async()=>{
    await axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => setData(response.data))
      .catch(error => console.error("Error fetching data", error));
  }
  console.log(data,'data')
  return (
    <div>
        <h1>User Data</h1>
        <table className="user-table">
        <thead>
          <tr>
            <th>ID </th>
            <th >Name </th>
            <th>Address (City & Zipcode)</th>
            <th>Company Name</th>
          </tr>
        </thead>
        <tbody>
          
            <tr className="">
              <td>1</td>
              <td>Name</td>
              <td>Address</td>
              <td>Company name</td>
            </tr>
        
        </tbody>
      </table>
    </div>
  )
}

export default List