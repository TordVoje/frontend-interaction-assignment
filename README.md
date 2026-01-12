# Front-End Interaction Project (FET Course Assignment)

A front-end web application built as part of a Front-End Technologies (FET) course assignment.  
The project focuses on JavaScript, jQuery, API consumption, and accessibility, using a provided HTML structure.

No additional HTML files were created. All required functionality is implemented using JavaScript files only.

## Project Overview

This project enhances a static web page by adding interactive behavior across multiple sections, including user interaction, dynamic content updates, API requests, and accessibility improvements.

All functionality is implemented using **Vanilla JavaScript and jQuery**, following strict assignment constraints.

## Technologies Used

- JavaScript
- jQuery
- HTML (provided)
- Bootstrap & Bootstrap Icons
- External REST API

## Implemented Features

### Welcome Section

- Displays a Bootstrap Toast notification when the **Like** button is clicked
- Adds an additional **“I’m Bored”** button
- Fetches data from the **Bored API** using a GET request
- Logs API responses to the browser console

### Table Section

- Dynamically populates a table with five unique rows using JavaScript
- Uses icons (Bootstrap Icons) instead of images
- Clicking a table icon opens it in a new browser tab
- Applies hover effects to odd table rows using jQuery

### About Me Section

- Replaces all placeholder text with custom personal content on page load
- Dynamically updates the student name
- Changes background and text color when the content is clicked

### Contact Information Section

- Collects user input for email, phone number, and address
- Validates user input (including email format)
- Updates existing contact details using jQuery selectors only
- Outputs formatted contact details to the browser console

### Accessibility Section

- Implements a toggle switch to improve readability
- Increases all paragraph (`<p>`) text size by 20% when enabled
- Restores original font size when disabled

## What This Project Demonstrates

- DOM manipulation without modifying HTML structure
- jQuery event handling and selectors
- Client-side input validation
- REST API consumption
- Dynamic styling and user feedback
- Accessibility-focused UI enhancements
- Clean separation of concerns using modular JavaScript files

## Possible Improvements
- Animations for UI interactions
- Enhanced accessibility controls

