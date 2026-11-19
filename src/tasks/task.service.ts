import { Injectable, NotFoundException } from "@nestjs/common";
import { inject } from "vitest";
import { CreateTaskDto } from "./dto/create-task.js";
import { UnknownExportException } from "@nestjs/core/internal";



export interface Task {
    id: number;
    title: string;
    completed: boolean
}
@Injectable()

export class TaskService{
    private tasks : any[] = []

    private nextId = 1

    create(dto: CreateTaskDto)
    {
        const task = {
            id : this.nextId++,
            title: dto.title,
            completed: dto.completed??false
        }

        this.tasks.push(task)

        return dto
    }

    findAll(){
        return this.tasks
    }

    findOne(id:number){
        const task = this.tasks.find((t) => t.id === id)
        if(!task){
            throw new NotFoundException('task not found')
        }

        return task;
    }

    update(id:number, dto:UpdateTaskDto )
    {
        const task = this.findOne(id)

        Object.assign(task.dto)

        return task
    }

    remove(id:number){
        this.findOne(id)

        this.tasks = this.tasks.filter((t)=> t.id !== id)

        return {
            message: 'deleted'
        }
    }
}



