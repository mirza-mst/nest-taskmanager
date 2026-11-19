import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { dot } from "node:test/reporters";
import { CreateTaskDto } from "./dto/create-task.dto.js";
import { TaskService } from "./task.service.js";
import { get } from "http";
import { UpdateTaskDto } from "./dto/update-task.dto.js";

@Controller('tasks')

export class TaskController{
    constructor(private taskService:TaskService){}

    @Post()
    create(@Body() dto: CreateTaskDto){
        return this.taskService.create(dto)
    }

    @Get()
    findAll()
    {
        return this.taskService.findAll()
    }

    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe) id:number
    ){
        
        return this.taskService.findOne(id)
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id:number,
        @Body() dto : UpdateTaskDto
    )
    {
        return this.taskService.update(id, dto)
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id:number)
    {
        return this.taskService.remove(id)
    }
}