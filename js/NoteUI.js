import {NoteManager} from './Notemanager.js';

class NoteUI{
    constructor(){
        this.noteManager = new NoteManager();
        this.noteManager.on('addNote',(note)=>this.renderNote(note));
        this.initFormEvents();
    }

    renderNotes(){
        let container = document.getElementById('notes-container');
        container.textContent = '';
        let notes = this.noteManager.showAllNotes();
        for (let i=0; i < notes.length; i++){
            let noteElem = document.createElement('div');
            let note = notes[i];
            noteElem.className = 'notes_note';
            noteElem.innerHTML=`<div> Заметка № ${note.id}</div>
                            <h2>${note.title}</h2>
                            <div>${note.content}</div>
                            <span>${new Date(note.createdAt).toLocaleString()} </span>
                            ${note.isPinned ?`<span>Pinned</span>`:''}`
            container.appendChild(noteElem);
        }
    }

    renderNote(note){
        let container = document.getElementById('notes-container');
        let noteElem = document.createElement('div');
        noteElem.className = 'notes_note';
        noteElem.innerHTML=`<div> Заметка № ${note.id}</div>
                            <h2>${note.title}</h2>
                            <div>${note.content}</div>
                            <span>${new Date(note.createdAt).toLocaleString()} </span>
                            ${note.isPinned ?`<span>Pinned</span>`:''}`
        container.appendChild(noteElem);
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
        const title = document.getElementById('title');
        const content = document.getElementById('content');
        const success = document.getElementById('success');
        const addBtn = document.getElementById('add-btn');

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
            form.style.display = "block";
        }

    }

    renderDeleteNote(id){
        this.noteManager.deleteNote({id});
        this.renderNotes();
    }

    renderSearchNote(){
        let query = document.getElementById('search').value.trim();
        let container = document.getElementById('notes-container');
        container.textContent = '';

        let result = this.noteManager.searchNotes(query);
        if (!result || result.length === 0) {
            container.textContent = "Результаты по вашему запросу не найдены";
            return;
        }

        result.forEach(res => {
            let noteElem = document.createElement('div');
            noteElem.className = 'notes_note';
            noteElem.innerHTML = `<div> Заметка № ${res.id}</div>
                            <h2>${res.title}</h2>
                            <div>${res.content}</div>
                            <span>${new Date(res.createdAt).toLocaleString()} </span>
                            ${res.isPinned ?`<span>Pinned</span>`:''}`
            container.appendChild(noteElem);
        })
    }

    renderFilterNotes(choice){
        let container = document.getElementById('notes-container');
        container.textContent = '';
         let filterNodes =[];

         if (choice === 'all'){
            filterNodes= this.noteManager.showAllNotes();
         }
         if (choice === 'pinned'){
            filterNodes = this.noteManager.filterNotes('pinned');
         }

         filterNodes.forEach(note =>{
            let noteElem = document.createElement('div');
            noteElem.innerHTML = `<div> Заметка № ${note.id}</div>
                            <h2>${note.title}</h2>
                            <div>${note.content}</div>
                            <span>${new Date(note.createdAt).toLocaleString()} </span>
                            ${note.isPinned ?`<span>Pinned</span>`:''}`
            container.appendChild(noteElem);
            }
         )

    }

    renderOnOfPinned(id){
        this.noteManager.togglePin(id);
        this.renderNotes();
    }
} 