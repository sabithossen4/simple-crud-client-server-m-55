import React from 'react';
import { useLoaderData } from 'react-router';

const UpdateUser = () => {
  const user = useLoaderData();

  const handelUpdateUser = (e) =>{
      e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value; 
    const updateUser = {name,email} ;  
    console.log(updateUser);

    fetch(`http://localhost:3000/users/${user._id}`,{
      method:'PUT', 
      headers: {
        'content-type': 'application/json'
      },
      body:JSON.stringify(updateUser)
    })
    .then(res => res.json())
    .then(data => {
      if(data.modifiedCount){
        console.log('update', data)
      }
      
      
    })
  }

  return (
    <div>
      <h1>Update User</h1>
      <form onSubmit={handelUpdateUser}>
        <input type="text" name="name" defaultValue={user.name} /><br />
        <input type="email" name="email" defaultValue={user.email} /><br />
        <input type="submit" value='Add Update'  />
      </form>
    </div>
  );
};

export default UpdateUser;