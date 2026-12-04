import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";

export interface User {
    name: string;
    age: number;
}

@Injectable()
export class TasksService{
    private tasks: any[] = [];

    getTasks(query:any){
        console.log('Objeto Query:',query);        
        return this.tasks;
    }
    getTask(id: number){
        console.log('Param id:',id); 
        const taskFound = this.tasks.find(task => task.id === id);
        if (!taskFound) {
            throw new NotFoundException(`Task with id ${id} not found`);
        }
        return taskFound;
    }
    createTask(task:CreateTaskDto){
        this.tasks.push({
            ...task,
            id: this.tasks.length + 1
        });
        return task;
    }
    updateTask(task: UpdateTaskDto){
        return 'Actualizando tareas';
    }
    deleteTask(){
        return 'Eliminando tareas';
    }
    updateTaskStatus(){
        return 'Actualizando estado de tareas';
    }
}