import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from "@nestjs/common";
import { CreateTaskDto } from "./dto/create-task.dto.js";
import { TaskService } from "./task.service.js";

import { UpdateTaskDto } from "./dto/update-task.dto.js";
import { currentUser } from "../auth/current-user.decorator.js";
import { JwtAuthGuard } from "../auth/jwt.auth.guard.js";

@UseGuards(JwtAuthGuard)
@Controller('tasks')

export class TaskController{
    constructor(private taskService:TaskService){}

    @Post()
    create(@currentUser() user:{id:number}, @Body() dto: CreateTaskDto ){
        return this.taskService.create(user.id,dto)
    }

    @Get()
    findAll(@currentUser() user:{id:number})
    {
        return this.taskService.findAll(user.id)
    }

    @Get(':id')
    findOne(
        @currentUser() user:{id:number},
        @Param('id', ParseIntPipe) id:number
    ){
        
        return this.taskService.findOne(user.id,id)
    }

    @Patch(':id')
    update(
        @currentUser() user:{id:number},
        @Param('id', ParseIntPipe) id:number,
        @Body() dto : UpdateTaskDto
    )
    {
        return this.taskService.update(user.id, id, dto)
    }

    @Delete(':id')
    delete(
        @currentUser() user: {id:number},
        @Param('id', ParseIntPipe) id:number
        
    )
    {
        return this.taskService.remove(user.id, id)
    }
}