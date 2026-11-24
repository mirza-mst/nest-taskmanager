import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateTaskDto } from "./dto/create-task.dto.js";
import { UpdateTaskDto } from "./dto/update-task.dto.js";



@Injectable()

export class TaskService{

    constructor(private readonly prisma:PrismaService ){}

    async create(userId: number, dto: CreateTaskDto)
    {
        await this.prisma.task.create({
            data:{
                userId: userId,
                title: dto.title,
                completed: dto.completed ?? false,
            },

        })
        
        return {
            message: 'task created',
            statusCode : 201
        }
    }

    async findAll(userId : number){
        return this.prisma.task.findMany({
            where: {
                userId: userId,
            },
        })
    }

    async findOne(id:number, userId:number){
        const task = await this.prisma.task.findUnique({
            where : {id,userId}
        })

        if(!task){
            return NotFoundException
        }
        
        return task
    }

    async update(userId : number, id:number, dto:UpdateTaskDto )
    {
        const task = await this.prisma.task.update({
            where : {id , userId},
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

    async remove(userId:number, id:number){
        this.findOne(id,userId)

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



