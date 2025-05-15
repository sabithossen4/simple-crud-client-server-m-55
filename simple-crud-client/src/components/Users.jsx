import React, { use, useState } from 'react';
import { Link } from 'react-router';


const Users = ({usersPromise}) => { 
  
const initialUsers= use(usersPromise);
const [users, setUsers] = useState(initialUsers);
 console.log(initialUsers);

  const handeladdUsers = e => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const newUser = {name,email}
    console.log(newUser);

    fetch('http://localhost:3000/users',{
      method:'POST', 
      headers: {
        'content-type': 'application/json'
      },
      body:JSON.stringify(newUser)
    })
    .then(res => res.json())
    .then(data => {
      console.log('data after creating user in the db', data);
      newUser._id= data.insertedId;
      const newUsers =[...users, newUser]
      setUsers(newUsers);
      if(data.insertedId){
        alert('user added successfully')
        e.target.reset();
      }
    })
  }

  const handelDelete =(id) => {
    console.log('delete this User', id);
    fetch(`http://localhost:3000/users/${id}`, {
      method: 'DELETE'
    })
    .then(res => res.json())
    .then(data => {
      if(data.deletedCount){
        const remainingUsers = users.filter(user => user._id !== id);
        setUsers(remainingUsers)
      }
      console.log('after delete', data)
    })
  }

  return (
    <div>
        <h4>Users: {users.length}</h4>
      <form onSubmit={handeladdUsers}>
        <input type="text" name="name" /><br />
        <input type="email" name="email"  /><br />
        <input type="submit" value='Add User'  />
      </form>

      <div>
        {
          users.map(user => <p key={user.id} > 
          {user.name} : {user.email} 
          <Link to={`/users/${user._id}`}>  Details  </Link>   
          <Link to={`/update/${user._id}`}>  Edit    </Link>
          <button type='button' onClick={ () => handelDelete(user._id)}> Delete </button>
          </p>)
        }
      </div>
    </div>
  );
};

export default Users;