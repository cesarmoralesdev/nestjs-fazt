import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDataDto } from './dto/create-user.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller('/users')
@ApiTags('users')
export class UsersController {
    //Esta forma del constructor es la version abreviada de la forma de TaskController
    constructor(private usersService:UsersService) {}

    @Get()
    @ApiOperation({ summary: 'Get all users' })
    @ApiResponse({ status: 200, description: 'List of users' })
    @ApiResponse({ status: 403, description: 'Forbidden' })
    getAllUsers(){
        return this.usersService.getUsers();
    }
    @Post()
    @ApiOperation({ summary: 'Create a new user' })
    @ApiResponse({ status: 201, description: 'User created' })
    @ApiResponse({ status: 400, description: 'Bad Request' })
    createUser(@Body() user: CreateUserDataDto){
        return this.usersService.createUser(user);
    }
}
