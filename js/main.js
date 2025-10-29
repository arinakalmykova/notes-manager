import {NoteUI} from './NoteUI.js';


document.addEventListener('DOMContentLoaded', () => {
    const ui = new NoteUI();
    ui.renderNotes();

    const container = document.getElementById('notes-container');

    container.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.notes_delete-btn');
        const changeBtn = e.target.closest('.notes_change-btn');
        const pinBtn = e.target.closest('.notes_pined-btn');
        const note = e.target.closest('.notes_note');

        if (deleteBtn) {
            const id = deleteBtn.dataset.id;
            ui.renderDeleteNote(id);
            return;
        }

        if (changeBtn) {
            const id = changeBtn.dataset.id;
            ui.renderUpdateNote(id);
            return;
        }

        if (pinBtn) {
            const id = pinBtn.dataset.id;
            ui.renderOnOfPinned(id);
            return;
        }

        if(note){
            const id = note.dataset.id;
            ui.renderNote(id);
        }

        
    });

    const filter = document.querySelector('.filter_select');
    filter.onchange = (e) => {
        const choice = e.target.value;
        ui.renderFilterNotes(choice);
    };

    
    const searchBtn = document.querySelector('#search-btn');
    searchBtn.onclick = () => {
        ui.renderSearchNote();
    };

});

   