import {Note} from './Note.js';

export class NoteManager{
    
    constructor()
    {
        this.notes=[];
        this.events ={};
        this._loadFromStorage();
    }

    _loadFromStorage()
    {
        for(let i=0;i<localStorage.length;i++){
            const key = localStorage.key(i);
            const elem = localStorage.getItem(key);
            this.notes.push(Note.fromJSON(elem));
        }
    }

    saveToStorage(id,data)
    {
        localStorage.setItem(id,JSON.stringify(data));
    }

    addNote(note)
    {
        let id = Date.now();
        const createdAt = new Date();
        let noteElem = new Note(id,note.title,note.content,createdAt,false);
        this.notes.push(noteElem);
        this.saveToStorage(id,noteElem.toJSON());
        this.emit('addNote',noteElem);
    }

    deleteNote(id)
    {
        id = Number(id);
        this.notes = this.notes.filter(elem => elem.id != id);
        this.removeStorage(id);
        this.emit('deleteNote',id);
    }

    removeStorage(id)
    {
        localStorage.removeItem(id);
    }

    showAllNotes()
    {
        return this.notes;
    }

    searchNotes(query)
    {
        let notesSearch = [];
        for(let i=0;i<this.notes.length;i++){
            let note = this.notes[i];
            if ( note.title.toLowerCase().includes(query.toLowerCase()) || 
                note.content.toLowerCase().includes(query.toLowerCase())){
                notesSearch.push(note);
            }
        }
        return notesSearch;
    }

    filterNotes(filter)
    {
        if (filter === 'pinned'){
            return this.notes.filter(elem => elem.isPinned);
        }
        return this.notes;
    }

    updateNote(id, updates)
    {
        let note = this.notes.find (el => el.id === id);
        if (!note) throw new Error("Ошибка! запись не найдена!");
        else {
            if (updates.title !== undefined) note.title=updates.title;
            if (updates.content !== undefined) note.content=updates.content;
            if (updates.isPinned !== undefined) note.isPinned=updates.isPinned;
            this.saveToStorage(id,note);
            this.emit("updateNote",note);
        }
        
    }

    togglePin(id) {
        id = Number(id);
        const note = this.notes.find(el => el.id === id);
        if (!note) throw new Error("Ошибка! запись не найдена!");
        note.isPinned = !note.isPinned;
        this.saveToStorage(id,note);
        this.emit('togglePin', note);
    }


    on(eventName,callback)
    {
        if(!this.events[eventName]){
            this.events[eventName]=[]
        }
        this.events[eventName].push(callback);
    }

    emit(eventName,data)
    {
        if(this.events[eventName]){
            this.events[eventName].forEach(callback=> callback(data));
        }
    }
}