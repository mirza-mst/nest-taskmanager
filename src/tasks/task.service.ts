import { Injectable, NotFoundException } from "@nestjs/common";
import { inject } from "vitest";
import { CreateTaskDto } from "./dto/create-task.dto.js";
import { UnknownExportException } from "@nestjs/core/internal";
import { UpdateTaskDto } from "./dto/update-task.dto.js";
import { title } from "node:process";
import { PrismaService } from "../prisma/prisma.service.js";
import { STATUS_CODES } from "node:http";



@Injectable()

export class TaskService{

    constructor(private readonly prisma:PrismaService ){}

    async create(dto: CreateTaskDto)
    {

        const task = {
            title : dto.title,
            completed: dto.completed
        }

        await this.prisma.task.create({
            data:{
                title: dto.title,
                completed: dto.completed ?? false,
            },

        })
        
        return {
            message: 'task created',
            statusCode : 201
        }
    }

    async findAll(){
        return this.prisma.task.findMany()
    }

    async findOne(id:number){
        const task = await this.prisma.task.findUnique({
            where : {id : id}
        })

        if(!task){
            return NotFoundException
        }
        
        return task
    }

    async update(id:number, dto:UpdateTaskDto )
    {
        const task = await this.prisma.task.update({
            where : {id : id},
            data:{
                title     : dto.title,
                completed : dto.completed
            }
        })

        return {
            message: 'task updated',
            statusCode : 200
        }

    }

    async remove(id:number){
        this.findOne(id)

        const task = await this.prisma.task.delete(
            {
                where: {id : id}
            }
        )

        return {
            message: 'task deleted',
            statusCode: 204
        }
    }
}



