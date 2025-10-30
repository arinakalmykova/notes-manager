import {NoteManager} from './Notemanager.js';

export class NoteUI{
    constructor(manager){
        this.noteManager = manager;
        this.noteManager.on('addNote',()=>this.renderNotes());
        this.initFormEvents();
        this.currentFilter = 'all';
    }

    renderNotes()
    {
        this.renderNotesByType('all');
    }

    renderNote(id)
    {  
        let note = this.noteManager.notes.find(el => el.id === id);
        if (!note) {
            console.error("Заметка не найдена:", id);
            return;
        }
        const noteElem = this.renderSingleNote(note, true);
        const backBtn = noteElem.querySelector('.notes_back-btn');
        backBtn.onclick = () => this.handleBackButton();
    }

    handleBackButton() {
        switch (this.currentFilter) {
            case 'pinned':
                this.renderFilterNotes('pinned');
                break;
            case 'search':
                this.renderSearchNote();
                break;
            default:
                this.renderNotes();
        }
    }

    renderNotesByType(type = 'all', query = '') {
        this.currentFilter = type;
        let notes = [];

        if (type === 'pinned') notes = this.noteManager.filterNotes('pinned');
        else if (type === 'search') notes = this.noteManager.searchNotes(query);
        else notes = this.noteManager.showAllNotes();

        const msg = type === 'search' ? "Результаты по вашему запросу не найдены" : "Нет заметок";
        this.renderNotesList(notes, msg);
    }

    renderSingleNote(note, isDetail = false) {
        const container = document.getElementById('notes-container');
        container.textContent = "";

        const noteElem = this.createNoteElement(note, isDetail);
        container.appendChild(noteElem);

        return noteElem; 
    }

    renderNotesList(notes, emptyMessage = "Нет заметок для отображения") {
        const container = document.getElementById('notes-container');
        container.textContent = '';

        if (!notes || notes.length === 0) {
            container.textContent = emptyMessage;
            return;
        }

        notes.forEach(note => {
            container.appendChild(this.createNoteElement(note));
        });
    }


    createNoteElement(note, isDetail = false) {
        const noteElem = document.createElement('div');
        noteElem.className = isDetail ? 'notes_note__content' : 'notes_note';
        noteElem.dataset.id = note.id;

        let contentHTML = `
            <div id="id-title">
                <div id="id-note">Заметка № ${note.id}</div>
                <h2>${note.title}</h2>
                ${isDetail ? `<h3>${note.content}</h3>` : ""}
                <span id="date">${new Date(note.createdAt).toLocaleString()}</span>
            </div>
        `;

        let buttonsHTML = `
            <div class="notes_buttons${isDetail ? '__content' : ''}">
                <div class="notes_pined-btn btn" data-id="${note.id}">
                    ${note.isPinned
                        ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                class="bi bi-bookmark-fill" viewBox="0 0 16 16">
                                <path d="M2 2v13.5a.5.5 0 0 0 .74.439L8 13.069l5.26
                                2.87A.5.5 0 0 0 14 15.5V2a2 2 0 0 0-2-2H4a2
                                2 0 0 0-2 2"/>
                        </svg>`
                        : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                class="bi bi-bookmark" viewBox="0 0 16 16">
                                <path d="M2 2a2 2 0 0 1 2-2h8a2
                                2 0 0 1 2 2v13.5a.5.5 0 0
                                1-.777.416L8 13.101l-5.223
                                2.815A.5.5 0 0 1 2
                                15.5zm2-1a1 1 0 0 0-1
                                1v12.566l4.723-2.482a.5.5
                                0 0 1 .554 0L13
                                14.566V2a1 1 0 0
                                0-1-1z"/>
                        </svg>`}
                </div>

                <div class="notes_delete-btn btn" data-id="${note.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                        fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0
                        1 6 6v6a.5.5 0 0 1-1
                        0V6a.5.5 0 0 1 .5-.5m2.5
                        0a.5.5 0 0 1 .5.5v6a.5.5
                        0 0 1-1 0V6a.5.5 0 0
                        1 .5-.5m3 .5a.5.5 0 0 0-1
                        0v6a.5.5 0 0 0 1
                        0z"/>
                        <path d="M14.5 3a1 1 0 0
                        1-1 1H13v9a2 2 0 0
                        1-2 2H5a2 2 0 0
                        1-2-2V4h-.5a1 1 0 0
                        1-1-1V2a1 1 0 0
                        1 1-1H6a1 1 0 0
                        1 1-1h2a1 1 0 0
                        1 1 1h3.5a1 1 0 0
                        1 1 1zM4.118 4 4
                        4.059V13a1 1 0 0
                        0 1 1h6a1 1 0 0
                        0 1-1V4.059L11.882
                        4zM2.5 3h11V2h-11z"/>
                    </svg>
                </div>

                <div class="notes_change-btn btn" data-id="${note.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                        fill="currentColor" class="bi bi-repeat" viewBox="0 0 16 16">
                        <path d="M11 5.466V4H5a4 4 0 0
                        0-3.584 5.777.5.5 0 1
                        1-.896.446A5 5 0 0 1 5
                        3h6V1.534a.25.25 0 0
                        1 .41-.192l2.36 1.966c.12.1.12.284
                        0 .384l-2.36 1.966a.25.25 0 0
                        1-.41-.192m3.81.086a.5.5
                        0 0 1 .67.225A5 5 0 0 1
                        11 13H5v1.466a.25.25 0 0
                        1-.41.192l-2.36-1.966a.25.25
                        0 0 1 0-.384l2.36-1.966a.25.25
                        0 0 1 .41.192V12h6a4 4 0 0
                        0 3.585-5.777.5.5 0 0
                        1 .225-.67Z"/>
                    </svg>
                </div>
        `;

        if (isDetail) {
            buttonsHTML += `
                <div class="notes_back-btn btn" data-id="${note.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                        fill="currentColor" class="bi bi-arrow-left" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5
                            0 1 0-.708-.708l-4 4a.5.5 0 0 0 0
                            .708l4 4a.5.5 0 0 0 .708-.708L2.707
                            8.5H14.5A.5.5 0 0 0 15 8"/>
                    </svg>
                </div>
            `;
        }

        buttonsHTML += `</div>`;
        noteElem.innerHTML = contentHTML + buttonsHTML;

        return noteElem;
    }

    createButtonsHTML(note, isDetail) {
    const icons = {
        pinned: note.isPinned ? this.getIcon('bookmark-fill') : this.getIcon('bookmark'),
        delete: this.getIcon('trash'),
        edit: this.getIcon('repeat'),
        back: this.getIcon('arrow-left')
    };

    let buttons = `
        <div class="notes_buttons${isDetail ? '__content' : ''}">
            <div class="notes_pined-btn btn" data-id="${note.id}">${icons.pinned}</div>
            <div class="notes_delete-btn btn" data-id="${note.id}">${icons.delete}</div>
            <div class="notes_change-btn btn" data-id="${note.id}">${icons.edit}</div>
            ${isDetail ? `<div class="notes_back-btn btn" data-id="${note.id}">${icons.back}</div>` : ""}
        </div>
    `;

    return buttons;
    }

    getIcon(name) {
        const icons = {
            'bookmark-fill': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                fill="currentColor" class="bi bi-bookmark-fill" viewBox="0 0 16 16">
                <path d="M2 2v13.5a.5.5 0 0 0 .74.439L8
                13.069l5.26 2.87A.5.5 0 0 0 14
                15.5V2a2 2 0 0 0-2-2H4a2
                2 0 0 0-2 2"/>
            </svg>`,

            'bookmark': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                fill="currentColor" class="bi bi-bookmark" viewBox="0 0 16 16">
                <path d="M2 2a2 2 0 0 1 2-2h8a2
                2 0 0 1 2 2v13.5a.5.5 0 0
                1-.777.416L8 13.101l-5.223
                2.815A.5.5 0 0 1 2
                15.5zm2-1a1 1 0 0 0-1
                1v12.566l4.723-2.482a.5.5
                0 0 1 .554 0L13
                14.566V2a1 1 0 0
                0-1-1z"/>
            </svg>`,

            'trash': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                <path d="M5.5 5.5A.5.5 0 0
                1 6 6v6a.5.5 0 0 1-1
                0V6a.5.5 0 0 1 .5-.5m2.5
                0a.5.5 0 0 1 .5.5v6a.5.5
                0 0 1-1 0V6a.5.5 0 0
                1 .5-.5m3 .5a.5.5 0 0 0-1
                0v6a.5.5 0 0 0 1
                0z"/>
                <path d="M14.5 3a1 1 0 0
                1-1 1H13v9a2 2 0 0
                1-2 2H5a2 2 0 0
                1-2-2V4h-.5a1 1 0 0
                1-1-1V2a1 1 0 0
                1 1-1H6a1 1 0 0
                1 1-1h2a1 1 0 0
                1 1 1h3.5a1 1 0 0
                1 1 1zM4.118 4 4
                4.059V13a1 1 0 0
                0 1 1h6a1 1 0 0
                0 1-1V4.059L11.882
                4zM2.5 3h11V2h-11z"/>
            </svg>`,

            'repeat': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                fill="currentColor" class="bi bi-repeat" viewBox="0 0 16 16">
                <path d="M11 5.466V4H5a4 4 0 0
                0-3.584 5.777.5.5 0 1
                1-.896.446A5 5 0 0 1 5
                3h6V1.534a.25.25 0 0
                1 .41-.192l2.36 1.966c.12.1.12.284
                0 .384l-2.36 1.966a.25.25 0 0
                1-.41-.192m3.81.086a.5.5
                0 0 1 .67.225A5 5 0 0 1
                11 13H5v1.466a.25.25 0 0
                1-.41.192l-2.36-1.966a.25.25
                0 0 1 0-.384l2.36-1.966a.25.25
                0 0 1 .41.192V12h6a4 4 0 0
                0 3.585-5.777.5.5 0 0
                1 .225-.67Z"/>
            </svg>`,

            'arrow-left': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                fill="currentColor" class="bi bi-arrow-left" viewBox="0 0 16 16">
                <path fill-rule="evenodd"
                    d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5
                    0 1 0-.708-.708l-4 4a.5.5 0 0 0 0
                    .708l4 4a.5.5 0 0 0 .708-.708L2.707
                    8.5H14.5A.5.5 0 0 0 15 8"/>
            </svg>`
        };

        return icons[name] || '';
    }


    validateNoteForm(data){
        let isValid = true;
        let error_title=document.getElementById('error-title');
        let error_content=document.getElementById('error-content');

        error_title.textContent='';
        error_content.textContent='';
        
        if (!data.title || data.title.trim().length === 0) {
            error_title.textContent = "Введите заголовок заметки";
            isValid = false;
        } else if (data.title.length > 100) {
            error_title.textContent = "Заголовок не должен превышать 100 символов";
            isValid = false;
        }

        if (!data.content || data.content.trim().length === 0) {
            error_content.textContent = "Введите содержание заметки";
            isValid = false;
        }
            return isValid;
    }


    initFormEvents(){
        const form = document.getElementById('note-add-form');
        const modal = document.getElementById('modal');
        const title = document.getElementById('title');
        const content = document.getElementById('content');
        const success = document.getElementById('success');
        const addBtn = document.getElementById('add-btn');
        const closeBtn = document.querySelector(".close");

        form.onsubmit=(e) =>{
            e.preventDefault();
            let data ={
                title:title.value,
                content:content.value
            }
        
            if(this.validateNoteForm(data)){
                this.noteManager.addNote(data);
                form.reset();
                success.textContent="Запись успешно добавлена!";
            }
        }

        title.oninput = () => {
            document.getElementById('error-title').textContent = '';
        };

        content.oninput = () => {
            document.getElementById('error-content').textContent = '';
        };

        addBtn.onclick = () => {
            if (modal.style.display === "block") modal.style.display = "none";
            else if( modal.style.display === "none") modal.style.display = "block";
        }

        closeBtn.onclick = () => {
            modal.style.display = "none";
        };

    }

    renderDeleteNote(id){
        this.noteManager.deleteNote(id);
        this.renderNotes();
    }


    renderSearchNote(){
        let query = document.getElementById('search').value.trim();
        this.renderNotesByType('search', query);
    }

    renderFilterNotes(choice){
        this.renderNotesByType(choice);
    }

    renderUpdateNote(id) {
        const note = this.noteManager.showAllNotes().find(n => n.id === id);
        if (!note) {
            alert("Заметка не найдена!");
            return;
        }

        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h2>Редактировать заметку</h2>
                <form id="edit-form">
                    <label>Заголовок:</label>
                    <input type="text" id="edit-title" value="${note.title}" required>

                    <label>Содержание:</label>
                    <textarea id="edit-content" required>${note.content}</textarea>

                    <label>
                        <input type="checkbox" id="edit-pinned" ${note.isPinned ? 'checked' : ''}>
                        Закрепить заметку
                    </label>

                    <button type="submit" id="submit-btn">Сохранить изменения</button>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
        modal.style.display = 'flex';
        modal.style.flexDirection = 'column';

        const closeBtn = modal.querySelector('.close');
        closeBtn.onclick = () => modal.remove();

        window.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };

        const form = modal.querySelector('#edit-form');
        form.onsubmit = (e) => {
            e.preventDefault();

            const updates = {
                title: document.getElementById('edit-title').value.trim(),
                content: document.getElementById('edit-content').value.trim(),
                isPinned: document.getElementById('edit-pinned').checked
            };

            this.noteManager.updateNote(id, updates);
            this.renderNotes();
            modal.remove();
        };
    }

    renderOnOfPinned(id){
        this.noteManager.togglePin(id);
        this.renderNotes();
    }
} 