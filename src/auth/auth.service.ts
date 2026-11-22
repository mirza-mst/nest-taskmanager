import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly prisma:PrismaService, private jwt: JwtService){}

    async register(dto: RegisterDto){
        const hashed= await bcrypt.hash(dto.password,10)   

        const user = await this.prisma.user.create(
            {
                data: {
                    email: dto.email,
                    password: hashed
                }
            }
        )
    }

    async login (dto: LoginDto)
    {
        const user = await this.prisma.user.findUnique({
            where: {
                email: dto.email
            },
        })

        if (!user){
            throw new UnauthorizedException('invalid user')
        }

        const isPasswordValid = await bcrypt.compare(
            dto.password,
            user.password,
        );

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return {access_token : this.jwt.sign({
            sub: user.id,
            email: user.email
        })}
    }

}
