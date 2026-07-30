# 🎨 Colour Generator

A simple and interactive **Colour Generator** web application built using **HTML, Tailwind CSS, and JavaScript**.

The application generates random HEX colours, displays them visually, allows users to copy the HEX code, and saves the last generated colour using the **Browser Local Storage API**.

## 🚀 Features

- 🎨 Generate random HEX colours
- 🖼️ Display generated colour in a preview box
- 🔢 Show the HEX colour code
- 📋 Copy HEX code to clipboard
- 💾 Save the generated colour using Local Storage
- 🔄 Restore the previous colour after refreshing the page
- 📱 Responsive UI built with Tailwind CSS

## 🛠️ Technologies Used

- HTML5
- Tailwind CSS
- JavaScript (ES6)
- Local Storage API
- Clipboard API

## 📂 Project Structure

```
Colour-Generator/
│
├── index.html
├── app.js
└── README.md
```

## ⚙️ How It Works

### 🎲 Random Colour Generation

The application generates a HEX colour by randomly selecting characters from:

```
0123456789ABCDEF
```

A HEX colour consists of 6 characters:

Example:

```
#4A90E2
```

The JavaScript creates a random colour using `Math.random()` and updates the UI.

---

### 🎨 Updating the Colour

When the **Generate Colour** button is clicked:

1. A random HEX colour is generated
2. The colour preview box changes
3. The HEX code text updates
4. The colour is saved in Local Storage

Example:

```javascript
box.style.backgroundColor = color;
code.innerText = color;
localStorage.setItem("color", color);
```

---

### 💾 Local Storage

The application remembers the last generated colour even after refreshing the page.

Saving:

```javascript
localStorage.setItem("color", color);
```

Retrieving:

```javascript
localStorage.getItem("color");
```

---

### 📋 Copy HEX Code

Users can copy the generated colour code using the Clipboard API:

```javascript
navigator.clipboard.writeText(code.innerText);
```

---

## ▶️ Running the Project Locally

1. Clone the repository:

```bash
git clone https://github.com/jzzmiiinn/colour-generator.git
```

2. Open the project folder:

```bash
cd colour-generator
```

3. Open `index.html` in your browser.

No installation required.

---

## 📸 Preview

The application contains:

- A colour preview card
- Current HEX value display
- Generate Colour button
- Copy HEX Code button

---

## 📚 What I Learned

Through this project, I practiced:

- DOM manipulation
- JavaScript functions
- Random value generation
- Event listeners
- Browser Local Storage
- Clipboard API usage
- Connecting JavaScript with HTML and Tailwind CSS

---

## 🔮 Future Improvements

- Add colour history
- Add favourite colours
- Support RGB and HSL formats
- Add dark mode
- Add smooth colour transition animations
- Allow downloading generated colours

---

## 👩‍💻 Author

**Yasmin Ali**

Software Engineering Student | Frontend Developer

🌐 Portfolio:  
https://my-portfolio-yasmin-alis-projects-9cb51a9f.vercel.app

💻 GitHub:  
https://github.com/jzzmiiinn

---

⭐ If you like this project, consider giving it a star!
