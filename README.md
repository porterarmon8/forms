# Football Fan Registration

## Overview

Football Fan Registration is a React application that allows users to register their personal information and select their favorite NFL team. The application uses controlled forms, real-time validation, and error prevention to provide a user-friendly experience.

## Features

- Controlled form inputs using React state
- Real-time validation messages
- Disabled submit button until all fields are valid
- Form completion progress bar
- Registration confirmation message
- List of registered football fans
- Accessible labels and error messages
- Automatic form reset after successful submission

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite
- ESLint

## Installation and Setup

Install the project dependencies:

`npm install`

Start the development server:

`npm run dev`

Open the localhost URL displayed in the terminal.

## Screenshot

![Football Fan Registration](public/screenshot.png)

## Heuristics audit

| Heuristic | Location | Explanation | Future Improvement |
|---|---|---|---|
| Error prevention | App.jsx, App component, and validation.js | The submit button remains disabled until all fields are valid. The phone input also limits users to 10 characters to prevent incorrect entries. | Automatically format phone numbers. |
| Visibility of system status | App.jsx, App component | The progress bar displays how many fields have been completed. A confirmation message appears after successful registration. | Add a visual checkmark beside each valid field. |
| Help users recognize, diagnose, and recover from errors | App.jsx, renderError function, and validation.js | Error messages explain what is incorrect and how to fix it. For example, the phone field displays "Error: 10-digit phone required" when the input is invalid. | Provide an example of the required format below each input. |

## Project Structure

- `App.jsx`: Form components, state, and submission functionality.
- `App.css`: Application styling.
- `index.css`: Global styling.
- `validation.js`: Form validation rules.
- `main.jsx`: React application entry point.

## Current Limitations

Registrations are stored in React state and reset when the page is refreshed. Database persistence may be added in a future version.

## Author

Armon Porter

Morehouse College

Senior