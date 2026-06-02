# To-Do List

![HTML5](https://img.shields.io/badge/HTML5-FF6B00?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vanilla JS](https://img.shields.io/badge/Vanilla%20JavaScript-F0DB4F?style=for-the-badge&logo=javascript&logoColor=black)

### Project Title
- To-Do List
- A vanilla JavaScript to-do application with filtering, inline editing, and `localStorage` persistence.

### Preview
![To-Do List Preview](./Preview_Image-1.png)
![To-Do List Preview](./Preview_Image-2.png)
![To-Do List Preview](./Preview_Image-3.png)
![To-Do List Preview](./Preview_Image-4.png)

### Live Demo
[LIVE](https://MullaiVenese03.github.io/HTML-CSS-JS-Logic/To-Do%20List/)

### Features
- Add tasks using a text input and `Add` button
- Toggle completion state via checkbox (updates styling and persisted state)
- Inline edit task titles using `contenteditable` (saved on `focusout`)
- Delete tasks
- Filter tasks by `All`, `Active`, and `Completed`
- Persist tasks between page reloads using `localStorage` (`todo_tasks` key)
- Uses event delegation for clicks and updates to work with dynamically rendered tasks

### Technologies Used
- HTML5
- CSS3
- JavaScript (vanilla)
- Web Storage (`localStorage`)

### Project Structure
```text
To-Do List/
├─ index.html
├─ Script/
│  └─ script.js
├─ Style/
│  └─ style.css
├─ Assets/
│  └─ To-Do List.png
├─ Preview_Image-1.png
├─ Preview_Image-2.png
├─ Preview_Image-3.png
└─ Preview_Image-4.png
```

### What I Learned
- HTML concepts learned: `input` controls, `ul`/`li` rendering, and `contenteditable`-based editing.
- CSS concepts learned: Flexbox layout for the UI, state-based styling (e.g., `.completed`), and custom checkbox styling using `appearance: none`.
- JavaScript concepts learned: array-based state management, rendering UI from state (`render()`), JSON serialization with `localStorage`, and dataset-driven updates (`data-id`).
- UI/UX concepts learned: quick feedback loops (edit, complete, delete) and filtering views without losing data.
- Project architecture concepts learned: separating state (`tasks` + `currentFilter`) from rendering, and using event delegation to avoid adding listeners to every new list item.

### Challenges Faced
- Keeping the UI consistent after every update because the list is re-rendered from state
- Reliably saving edits made with `contenteditable` when the user finishes editing (`focusout`)
- Ensuring filter changes update what the user sees immediately (correctly applying `currentFilter`)
- Making click handling work for newly created tasks (event delegation + dynamic DOM)
- Styling and interaction details for custom checkbox visuals and the delete button

### How I Solved Them
- Used a single source of truth: the `tasks` array in memory.
- Implemented `saveAndRender()` to persist to `localStorage` and then refresh the list view.
- Rendered list items from `tasks` using `filteredTasks.map(...)`, and tagged each task with `data-id` so actions can target the right item.
- Attached one click listener to `taskList` and used class checks (`delete-btn`, `toggle-check`) to route delete/complete actions.
- Used a `focusout` listener on `taskList` to capture edits from the `contenteditable` element, then updated the corresponding task title in state.
- Implemented filter logic by updating `currentFilter` based on the clicked filter button and calling `render()` immediately.

### Future Improvements
- Add `Enter` key support for creating tasks (currently tasks are added via the button).
- Improve accessibility (ARIA labels for controls, keyboard navigation, and clearer focus handling for editable content).
- Replace repeated `id` attributes in generated markup with classes (to keep DOM validity clean).
- Add basic validation (prevent empty titles and trim whitespace consistently).
- Add richer task fields (due dates, priorities) and sorting.

### Installation
1. Clone the repository.
2. Open `To-Do List/index.html` in your browser.

### Author
- Mullai Venese - [MullaiVenese03](https://github.com/MullaiVenese03)
- Repository: [HTML-CSS-JS-Logic](https://github.com/MullaiVenese03/HTML-CSS-JS-Logic)