
import { useState } from 'react';
import { validate } from './validation';
import './App.css';

const initialFields = {
  name: '',
  email: '',
  phone: '',
  category: ''
};

function App() {
  // Form state
  const [fields, setFields] = useState(initialFields);

  // Submitted registrations
  const [entries, setEntries] = useState([]);

  // Tracks fields the user has interacted with
  const [touched, setTouched] = useState({});

  // Submission confirmation
  const [message, setMessage] = useState('');

  // Real-time validation
  const errors = validate(fields);
  const isValid = Object.keys(errors).length === 0;
  const remainingFields = Object.keys(errors).length;

  // Update form fields
  function handleChange(event) {
    const { name, value } = event.target;

    setFields(previousFields => ({
      ...previousFields,
      [name]: value
    }));

    setTouched(previousTouched => ({
      ...previousTouched,
      [name]: true
    }));

    setMessage('');
  }

  // Mark a field as touched when the user leaves it
  function handleBlur(event) {
    const { name } = event.target;

    setTouched(previousTouched => ({
      ...previousTouched,
      [name]: true
    }));
  }

  // Submit registration
  function handleSubmit(event) {
    event.preventDefault();

    // Heuristic: Error prevention
    // Prevent invalid submissions, including Enter.
    if (Object.keys(validate(fields)).length > 0) {
      return;
    }

    setEntries(previousEntries => [
      ...previousEntries,
      { ...fields }
    ]);

    setFields(initialFields);
    setTouched({});

    // Heuristic: Visibility of system status
    setMessage('Registration submitted successfully!');
  }

  // Heuristic: Help users recognize and recover from errors
  function renderError(fieldName) {
    return (
      <div
        id={`${fieldName}-error`}
        className="error"
        aria-live="polite"
      >
        {touched[fieldName] && errors[fieldName]
          ? `Error: ${errors[fieldName]}`
          : ''}
      </div>
    );
  }

  return (
    <main className="container">
      <h1>Football Fan Registration</h1>
      <p>Register and select your favorite NFL team.</p>

      <p className="status" aria-live="polite">
        {remainingFields} of 4 fields remaining
      </p>

      <progress
        value={4 - remainingFields}
        max={4}
        aria-label="Form completion"
      />

      <form onSubmit={handleSubmit} noValidate>

        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={fields.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby="name-error"
          aria-invalid={Boolean(touched.name && errors.name)}
        />
        {renderError('name')}

        <label htmlFor="email">Email Address</label>

        {/* Error prevention: appropriate email input type */}
        <input
          id="email"
          name="email"
          type="email"
          value={fields.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby="email-error"
          aria-invalid={Boolean(touched.email && errors.email)}
        />
        {renderError('email')}

        <label htmlFor="phone">Phone Number</label>

        {/* Error prevention: phone input and length limit */}
        <input
          id="phone"
          name="phone"
          type="tel"
          maxLength={10}
          placeholder="10 digits"
          value={fields.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby="phone-error"
          aria-invalid={Boolean(touched.phone && errors.phone)}
        />
        {renderError('phone')}

        <label htmlFor="category">Favorite NFL Team</label>

        {/* Error prevention: require a team selection */}
        <select
          id="category"
          name="category"
          value={fields.category}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby="category-error"
          aria-invalid={Boolean(touched.category && errors.category)}
        >
          <option value="" disabled>Select a team</option>
          <option value="Atlanta Falcons">Atlanta Falcons</option>
          <option value="Baltimore Ravens">Baltimore Ravens</option>
          <option value="Dallas Cowboys">Dallas Cowboys</option>
          <option value="Philadelphia Eagles">Philadelphia Eagles</option>
          <option value="Kansas City Chiefs">Kansas City Chiefs</option>
          <option value="San Francisco 49ers">San Francisco 49ers</option>
          <option value="New England Patriots">New England Patriots</option>
          <option value="Green Bay Packers">Green Bay Packers</option>
          <option value="Pittsburgh Steelers">Pittsburgh Steelers</option>
          <option value="Miami Dolphins">Miami Dolphins</option>
          <option value="New York Giants">New York Giants</option>
          <option value="Los Angeles Rams">Los Angeles Rams</option>
          <option value="Chicago Bears">Chicago Bears</option>
          <option value="Seattle Seahawks">Seattle Seahawks</option>
          <option value="Denver Broncos">Denver Broncos</option>
          <option value="Tampa Bay Buccaneers">Tampa Bay Buccaneers</option>
          <option value="Washington Commanders">Washington Commanders</option>
          <option value="Minnesota Vikings">Minnesota Vikings</option>
          <option value="Buffalo Bills">Buffalo Bills</option>
          <option value="Cleveland Browns">Cleveland Browns</option>
          <option value="Arizona Cardinals">Arizona Cardinals</option>
          <option value="New Orleans Saints">New Orleans Saints</option>
          <option value="Indianapolis Colts">Indianapolis Colts</option>
          <option value="Tennessee Titans">Tennessee Titans</option>
          <option value="Carolina Panthers">Carolina Panthers</option>
          <option value="Las Vegas Raiders">Las Vegas Raiders</option>
          <option value="Los Angeles Chargers">Los Angeles Chargers</option>
          <option value="Jacksonville Jaguars">Jacksonville Jaguars</option>
          <option value="Houston Texans">Houston Texans</option>
          <option value="Cincinnati Bengals">Cincinnati Bengals</option>
          <option value="Detroit Lions">Detroit Lions</option>
          <option value="New York Jets">New York Jets</option>
        </select>
        {renderError('category')}

        {/* Error prevention: disable invalid submissions */}
        <button type="submit" disabled={!isValid}>
          Submit Registration
        </button>

      </form>

      <p className="success" aria-live="polite">
        {message}
      </p>

      <h2>Registered Fans ({entries.length})</h2>

      {entries.length === 0 && (
        <p>No registrations yet.</p>
      )}

      {entries.map((entry, index) => (
        <div className="entry" key={index}>
          <h3>{entry.name}</h3>
          <p>Email: {entry.email}</p>
          <p>Phone: {entry.phone}</p>
          <p>Team: {entry.category}</p>
        </div>
      ))}
    </main>
  );
}

export default App;
