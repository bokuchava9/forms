import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [RouterOutlet,RouterLink,FormsModule,CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {


 
tasks:string[]=[];
editIndex:number=-1;
editingText:any='';

addTask(data:any){
  this.tasks.push(data.task)
}




removeTask(index:number){
  this.tasks.splice(index,1)
}

editTask(index:number){
  this.editIndex=index;
  this.editingText=this.tasks[index];
}

saveEdit(){
  if(this.editingText !==-1){
    this.tasks[this.editIndex]=this.editingText;
    this.editIndex=-1;
    this.editingText='';
  }
}
}
