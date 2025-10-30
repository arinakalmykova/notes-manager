import {Note} from './Note.js';
import {NoteAPI} from './NoteAPI.js';

export class NoteManager{
    
    constructor()
    {
        this.notes=[];
        this.events ={};
    }

    async loadFromServer()
    {
        this.notes = await NoteAPI.getAllNotes();
    }

    async saveToServer(note)
    {
        return await NoteAPI.createNote(note);
    }

    async removeFromServer(id)
    {
        await NoteAPI.deleteNote(id);
    }

    async updateToServer(id,updates)
    {
        await NoteAPI.updateNote(id,updates);
    }

    async addNote(note)
    {
        const noteData = {
            title: note.title,
            content: note.content,
            isPinned: false,
            createdAt: new Date()
        };

        const saved = await this.saveToServer(noteData);
        if (!saved) return;

        const noteElem = new Note(saved.id, saved.title, saved.content, new Date(saved.createdAt), saved.isPinned);

        this.notes.push(noteElem);
        this.emit('addNote', noteElem);
    }

    async deleteNote(id)
    {
        this.notes =  this.getNoteById(id);
        await this.removeFromServer(id);
        this.emit('deleteNote',id);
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

    async updateNote(id, updates)
    {
        let note = this.getNoteById(id);
        if (!note) throw new Error("Ошибка! запись не найдена!");
        else {
            if (updates.title !== undefined && updates.content !== undefined && updates.isPinned !== undefined) {
                Object.assign(note,updates)
            } 
            await this.updateToServer(id,updates)
            this.emit("updateNote",note);
        }
    }

    async togglePin(id) {
        const note = this.getNoteById(id);
        if (!note) throw new Error("Ошибка! запись не найдена!");
        note.isPinned = !note.isPinned;
        const noteData = {
            title: note.title,
            content: note.content,
            isPinned: note.isPinned,
            createdAt: note.createdAt
        };

        await this.updateToServer(id, noteData);
        this.emit('togglePin', note);
    }

    getNoteById(id) {
        const note = this.notes.find(el => el.id === id);
        if (!note) throw new Error("Ошибка! запись не найдена!");
        return note;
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