import './App.css';
import { useState } from 'react';

function App() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState({
    value: '',
    isTouched: false
  });
  const [role, setRole] = useState('role');

  const getIsFormValid = () => {
    return (
      firstName.trim() !== '' &&
      lastName.trim() !== '' &&
      email.trim() !== '' &&
      password.value.length >= 8 &&
      role !== 'role'
    );
  }

  const clearForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword({ value: '', isTouched: false });
    setRole('role');
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (getIsFormValid()) {
      const formData = {
        firstName,
        lastName,
        email,
        password: password.value,
        role
      };
      console.log('Form Data Submitted: ', formData);
      clearForm();
    }
  };

  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <fieldset>
          <h2>Registration Form</h2>
          <div className="First Name"><input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          /></div>
          <div className="Last Name"><input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          /></div>
          <div className="Email"><input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /></div>
          <div className="Password"><input
            type="password"
            placeholder="Password"
            value={password.value}
            onChange={(e) => setPassword({ value: e.target.value, isTouched: true })}
            onBlur={() => setPassword(prev => ({ ...prev, isTouched: true }))}
          /></div>
          <div className="Role"><select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="role" disabled>Select Role</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
            <option value="guest">Guest</option>
          </select></div>
          {password.isTouched && password.value.length < 8 && (
            <div className="error">Password must be at least 8 characters long.</div>
          )}
          <button type="submit" disabled={!getIsFormValid()}>Submit</button>
        </fieldset>
      </form>
    </div>
  );
}

export default App;
