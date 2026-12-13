export type Task = { id:string; title:string; done:boolean; priority:'عالية'|'متوسطة'|'منخفضة'; due:string; category:string }
export type Habit = { id:string; title:string; streak:number; completed:string[]; color:string }
export type Note = { id:string; title:string; body:string; tag:string; updated:string }
export type Transaction = { id:string; title:string; amount:number; kind:'دخل'|'مصروف'; category:string; date:string }
export type Project = { id:string; title:string; description:string; progress:number; color:string; status:string }
export type StudyItem = { id:string; subject:string; topic:string; minutes:number; date:string; done:boolean }
export type DataState = { tasks:Task[]; habits:Habit[]; notes:Note[]; transactions:Transaction[]; projects:Project[]; study:StudyItem[]; goals:{id:string;title:string;progress:number;target:number}[] }
