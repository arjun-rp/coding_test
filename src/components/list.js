import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../App.css'

function List() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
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
        <input
        type="text"
        placeholder="Search User"
        value={search}
        onChange={(e) => {}}
        className="search-input"
      />
        <table className="tableWrapper">
        <thead>
          <tr>
            <th>ID </th>
            <th >Name </th>
            <th>Address (City & Zipcode)</th>
            <th>Company Name</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user, index) => (
            <tr key={user.id} className={index % 2 === 0 ? 'even-row' : 'odd-row'}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{`${user.address.city}, ${user.address.zipcode}`}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default List