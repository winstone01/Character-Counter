# Real-Time Character Counter

A simple, responsive character counter built with HTML, CSS, and JavaScript. As the user types, the app displays the total number of characters entered and the number remaining from a 50-character limit.

## Features

- Counts characters in real time
- Shows the number of characters remaining
- Enforces a 50-character maximum
- Responsive, centred card layout
- Custom Google Fonts and gradient styling
- Built with vanilla JavaScript—no frameworks or dependencies

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Fonts

## How It Works

JavaScript listens for keyboard input in the text area. Each time the user types, the app:

1. Reads the current text length.
2. Updates the total character count.
3. Subtracts that total from the text area's maximum length.
4. Displays the remaining number of characters.

## Project Structure

```text
real-time-character-counter/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

1. Download or clone the project.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a web browser.
4. Start typing in the text area to see the counters update.

## What I Practised

- Selecting HTML elements with `getElementById()`
- Responding to user input with an event listener
- Reading an element attribute with `getAttribute()`
- Updating page content through the DOM
- Using CSS variables, Flexbox, gradients, and custom fonts

## Possible Improvements

- Use the `input` event so pasted, dragged, or voice-entered text is also counted immediately
- Change the remaining counter colour when the limit is close
- Add a reset button
- Improve the text area's accessible label

## Author

Winstone Anderson

- GitHub: [winstone01](https://github.com/winstone01)
- Portfolio: [winstoneanderson.com](https://winstoneanderson.com)
