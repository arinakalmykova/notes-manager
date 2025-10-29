export class Note {
    isPinned=false;
    constructor(id,title,content,createdAt,isPinned){
        this.id=id;
        this.title=title;
        this.content=content;
        this.createdAt=createdAt;
        this.isPinned=isPinned;
    }

    toJSON(){
        return {
            id: this.id,
            title: this.title,
            content: this.content,
            createdAt: this.createdAt,
            isPinned: this.isPinned
        };
    }

    static fromJSON(data){
        let obj = JSON.parse(data);
        return new Note(obj.id,obj.title,obj.content,obj.createdAt,obj.isPinned)
    }

    get CreatedAt(){
        return this.createdAt;
    }

    set isPinned(value){
        this.isPinned=value;
    }
}