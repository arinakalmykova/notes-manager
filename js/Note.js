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

    set isPinned(value){
        this.isPinned=value;
    }
}