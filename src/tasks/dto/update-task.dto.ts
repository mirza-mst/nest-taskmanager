import { PartialType } from "@nestjs/mapped-types";
import { CreateTaskDto } from "./create-task.js";

export class UpdateTaskDto extends PartialType(CreateTaskDto){}