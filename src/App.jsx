import { useState } from 'react'
import React from 'react'
import './App.css'

function App() {
  const months = ['Jan', 'Feb', 'March', 'Apr', 'May', 'Jun', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [user, setUser] = useState({
    FirstName: "",
    Surname: "",
    Gender: "",
    Email: "",
    Password: ""
  });

  const [users, setUsers] = useState([]);

  function eventHandler(e) {
    const name = e.target.name;
    const value = e.target.value;
    setUser({ ...user, [name]: value });
  }

  function submitHandler(e) {
    e.preventDefault();
    setUsers([...users, user]);
    setUser({
      FirstName: "",
      Surname: "",
      Gender: "",
      Email: "",
      Password: ""

    })
  }

  return (
    <>

      <div className="flex justify-center">
        <img className='logo' src="/logo.svg" alt="facebook" />
      </div>

      <div className='flex justify-center'>
        <form className="border border-none w-1/3 inset-shadow-sm rounded-md">
          <div className="header text-center">
            <h1 className='font-bold text-xl'>Create a new account</h1>
            <p>It's quick and easy</p>
            <form className="border border-gray-200 w-full p-3 flex-col gap-2 rounded-sm">

              <div className="flex gap-2">
                <input
                  className="border border-gray-400 p-2 rounded flex-1"
                  type="text"
                  placeholder="First name"
                  value={user.FirstName}
                  name='FirstName'
                  onChange={eventHandler}
                />

                <input
                  className="border border-gray-400 p-2 rounded flex-1"
                  type="text"
                  placeholder="Surname"
                  value={user.Surname}
                  name='Surname'
                  onChange={eventHandler}
                />
              </div>

              <label htmlFor="Date" className='flex justify-start text-xs mt-4'>Date of birth</label>
              <div className='flex gap-2'>

                <select className="border w-1/3 p-2 rounded">
                  <option value="">0</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select className='border w-1/3 p-2 rounded'>
                  <option value="">Jan</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={months[i + 1]} value={months[i + 1]}>{months[i + 1]}</option>))}
                </select>
                <select className="border w-1/3 p-2 rounded">
                  <option value="">2025</option>
                  {Array.from({ length: 2025 - 1905 }, (_, index) => {
                    const year = 2025 - 1 - index;
                    return (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    );
                  })}
                </select>
              </div>
              <label className="flex justify-start text-xs mt-4">Gender</label>

              <div className="flex gap-2 mt-1">

                <label className="border border-gray-400 w-1/3 p-2 rounded flex justify-between items-center text-sm">
                  Female
                  <input type="radio" name="Gender" value={user.Gender} />
                </label>

                <label className="border border-gray-400 w-1/3 p-2 rounded flex justify-between items-center text-sm">
                  Male
                  <input type="radio" name="Gender" value={user.Gender} />
                </label>

                <label className="border border-gray-400 w-1/3 p-2 rounded flex justify-between items-center text-sm">
                  Custom
                  <input type="radio" name="Gender" value={user.Gender} />
                </label>

              </div>


              <input type="email" placeholder='Email address' className='border w-full p-2 rounded mt-4' value={user.Email} onChange={eventHandler} name='Email' />
              <input type="password" placeholder='New pasword' className='border w-full p-2 rounded mt-4' value={user.Password} onChange={eventHandler} name='Password' />

              <p className='text-left text-xs mt-4'>People who use our service may have uploaded your contact information to Facebook.
                <a className='text-bold' href=""> Learn more.</a></p>
              <p className='text-left text-xs mt-4'>By clicking Sign Up, you agree to our Terms, Privacy Policy and Cookies Policy. You may receive SMS notifications from us and can opt out at any time.</p>
              <button onClick={submitHandler} className="border bg-green-600 rounded px-12 py-1 font-bold text-white">
                Sign Up
              </button>
              <p className='text-blue-500 text-center mt-4'>Already have an account?</p>
            </form>
          </div>
        </form>
      </div>

      <div className="flex flex-wrap w-2/3 justify-around gap-4 mt-2">
        Signed Users:
        {users.map((User) => {
          return (
            <div className='border-gray-600 bg-gray-200 p-4 rounded-md w-1/4 text-center'>
              <h1>Name: {User.FirstName}</h1>
              <h1>Surname: {User.Surname}</h1>
              <h1>Email: {User.Email}</h1>
              <h1>Password: {User.Password}</h1>
            </div>
          );
        })}
      </div>
    </>
  )
}

export default App