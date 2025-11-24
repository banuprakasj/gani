import React, { useState } from 'react';
import './App.css';
function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = (event) => {
	event.preventDefault();
	// You can handle registration logic here
  };

  return (
	<div className="container">
	  <h1>Register</h1>
	  <form onSubmit={handleRegister} className="register-form">
		<div className="form-group">
		  <label htmlFor="name">Name</label>
		  <input
			type="text"
			id="name"
			value={name}
			onChange={(e) => setName(e.target.value)}
			required
		  />
		</div>
		<div className="form-group">
		  <label htmlFor="email">Email</label>
		  <input
			type="email"
			id="email"
			value={email}
			onChange={(e) => setEmail(e.target.value)}
			required
		  />
		</div>
		<div className="form-group">
		  <label htmlFor="password">Password</label>
		  <input
			type="password"
			id="password"
			value={password}
			onChange={(e) => setPassword(e.target.value)}
			required
		  />
		</div>
		<button type="submit">Register</button>
	  </form>
	</div>
  );
}

export default App;