// Get elements
const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

// Load notes when page opens
showNotes();

addBtn.addEventListener("click", function () {

  let notes = localStorage.getItem("notes");
  let notesArr = notes ? JSON.parse(notes) : [];

  if (noteInput.value.trim() === "") {
    alert("Please write something!");
    return;
  }

  // Add new note
  notesArr.push(noteInput.value);
  localStorage.setItem("notes", JSON.stringify(notesArr));

  noteInput.value = "";
  showNotes();
});

// Display notes
function showNotes() {
  let notes = localStorage.getItem("notes");
  let notesArr = notes ? JSON.parse(notes) : [];

  let html = "";

  notesArr.forEach((note, index) => {
    html += `
      <div class="col-md-3 mb-3">
        <div class="card p-2 shadow-sm">
          <p>${note}</p>
          <button class="btn btn-danger btn-sm" onclick="deleteNote(${index})">Delete</button>
        </div>
      </div>
    `;
  });

  notesContainer.innerHTML = html;
}

// Delete note
function deleteNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes"));
  notes.splice(index, 1);

  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}
