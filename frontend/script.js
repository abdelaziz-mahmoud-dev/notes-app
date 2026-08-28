const API_URL = "https://vanish-enable-slacked.ngrok-free.dev/api/notes";
const token = localStorage.getItem("token");

const noteForm = document.getElementById("noteForm");
const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const notesContainer = document.getElementById("notesContainer");

document.addEventListener("DOMContentLoaded", fetchNotes);

noteForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  if (!title || !content) return;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, content }),
  });

  titleInput.value = "";
  contentInput.value = "";
  fetchNotes();
});

async function fetchNotes() {
  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const notes = await res.json();
  renderNotes(notes);
}

function renderNotes(notes) {
  notesContainer.innerHTML = "";

  notes.forEach((note) => {
    const card = document.createElement("div");
    card.className = "note-card";
    card.innerHTML = `
      <h3>${escapeHTML(note.title)}</h3>
      <p>${escapeHTML(note.content)}</p>
      <div class="note-actions">
        <button class="edit-btn" onclick="editNote('${note._id}', '${escapeAttr(note.title)}', '${escapeAttr(note.content)}')">Edit</button>
        <button class="delete-btn" onclick="deleteNote('${note._id}')">Delete</button>
      </div>
    `;
    notesContainer.appendChild(card);
  });
}

async function deleteNote(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  fetchNotes();
}

async function editNote(id, oldTitle, oldContent) {
  const newTitle = prompt("Edit title:", oldTitle);
  if (newTitle === null) return;
  const newContent = prompt("Edit content:", oldContent);
  if (newContent === null) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title: newTitle, content: newContent }),
  });

  fetchNotes();
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return str.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
}

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "login.html";
});