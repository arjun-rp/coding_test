import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSortUp, faSortDown, faSort } from '@fortawesome/free-solid-svg-icons';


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
  const [sorting, setSorting] = useState({ key: 'id', direction: 'asc' });
  const handleSort = (key) => {
    let direction = 'asc';
    if (sorting.key === key && sorting.direction === 'asc') {
      direction = 'desc';
    }
    setSorting({ key, direction });
  };
  const sortedData = [...data].sort((a, b) => {
    if (a[sorting.key] < b[sorting.key]) return sorting.direction === 'asc' ? -1 : 1;
    if (a[sorting.key] > b[sorting.key]) return sorting.direction === 'asc' ? 1 : -1;
    return 0;
  });
  const filteredData = sortedData.filter(item =>
    item.id.toString().includes(search) || item.name.toLowerCase().includes(search.toLowerCase())
  );
  // console.log(data,'data')
  return (
    <>
        <h1>Coding Test Table</h1>
        <input
        type="text"
        placeholder="Search User by ID or Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
        <table className="tableWrapper">
        <thead>
          <tr>
            <th onClick={() => handleSort('id')}>
              ID {' '}
              {sorting.key === 'id' ? (
                sorting.direction === 'asc' ? (
                  <FontAwesomeIcon icon={faSortUp} />
                ) : (
                  <FontAwesomeIcon icon={faSortDown} />
                )
              ) : (
                <FontAwesomeIcon icon={faSort} />
              )}
            </th>

            <th onClick={() => handleSort('name')}>
              Name {' '}
              {sorting.key === 'name' ? (
                sorting.direction === 'asc' ? (
                  <FontAwesomeIcon icon={faSortUp} />
                ) : (
                  <FontAwesomeIcon icon={faSortDown} />
                )
              ) : (
                <FontAwesomeIcon icon={faSort} />
              )}
            </th>
            <th>Address (City & Zipcode)</th>
            <th>Company Name</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((user, index) => (
            <tr key={user.id} className={index % 2 === 0 ? 'even-row' : 'odd-row'}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{`${user.address.city}, ${user.address.zipcode}`}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default List