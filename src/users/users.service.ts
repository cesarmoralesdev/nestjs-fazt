import { Injectable } from '@nestjs/common';
import { CreateUserDataDto } from './dto/create-user.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    getUsers() {
        return this.prisma.user.findMany();
    }
    createUser(user: CreateUserDataDto) {
        return this.prisma.user.create({ data: user });
    }
}
