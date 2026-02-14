# Valentine's Day Special Website ❤️

A beautiful, interactive, multi-page website designed to celebrate love.

## 🚀 How to Run
1.  **No installation needed!**
2.  Simply double-click `index.html` to open the website in your browser.
3.  Enter the passcode to unlock.

## ⚙️ Customization Guide

### 1. Changing the Passcode
- Open `js/main.js` in a text editor (like Notepad or VS Code).
- Find the line: `const SECRET_CODE = "143";`
- Change `"143"` to your desired secret code.

### 2. Adding Memories (Photos)
- Place your photo files in the `assets/` folder (create one if it doesn't exist).
- Open `memories.html`.
- Replace the `<div class="memory-img-placeholder">...</div>` with your image tag:
  ```html
  <img src="assets/your-photo.jpg" alt="Description" style="width:100%; height:100%; object-fit:cover;">
  ```
- Update the `<h3>` and `<p>` tags with your own captions.

### 3. Updating the Quiz
- Open `js/quiz.js`.
- Modify the `quizData` array. You can change the questions, options, and the `correct` answer (a, b, c, or d).

### 4. Updating the Storyboard
- Open `storyboard.html`.
- Edit the text inside the `.timeline-content` blocks to tell your own story.

## 🎨 Color Palette
- **Purple**: #9D4EDD (Primary)
- **Pink**: #FF006E (Secondary)
- **Yellow**: #FFD60A (Accent)
- **Red**: #D90429 (Base)

Made with ❤️
