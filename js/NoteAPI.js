export class NoteAPI{
    static URL='http://localhost:3000/notes';

    static async getAllNotes(){
        try{
            const response = await fetch(this.URL);
            return await response.json();
        }
        catch(err) {
            console.log("Ошибка загрузки заметок",err);
            return [];
        }
    }

    static async createNote(note){
        try
        {
            const response = await fetch(this.URL,{
                method:'POST',
                headers:{'Content-Type': 'application/json'},
                body: JSON.stringify(note)
            });
            return await response.json();
        }

        catch(err)
        {
            console.log("Ошибка загрузки заметок",err);
            return null;
        }
    }

    static async deleteNote(id){
        try{
            await fetch(`${this.URL}/${id}`, {
                method: 'DELETE'
            })
        }
        catch (err) {
            console.log("Ошибка удаления заметки",err);
        }
    }

    static async updateNote(id,updates){
        try
        {
            const res = await fetch(`${this.URL}/${id}`,{
                method:'PATCH',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify(updates)
            });
            return await res.json(); 
        }

        catch(err)
        {
             console.log("Ошибка обновления заметки",err);
        }
    }
}