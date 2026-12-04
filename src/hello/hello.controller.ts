import { Controller, Get, HttpCode, Param, ParseBoolPipe, ParseIntPipe, Post, Query, Req, Res, UseGuards } from '@nestjs/common';
import * as express from 'express';
import { ValidauserPipe } from './pipes/validauser/validauser.pipe';
import { AuthGuard } from './guards/auth/auth.guard';

@Controller()
export class HelloController {
  @Get('/hello')
  index(@Req() request: express.Request, @Res() response: express.Response) {
    console.log(request.url);
    response.json({
      message: 'Hello World',
    });
  }
  @Get('notfound')
  @HttpCode(404)
  notFoundPage(){
    return '404 not found';
  }
  @Get('new')
  @HttpCode(201)
  somethingnew(){
    return 'Something new';
  }
  @Get('error')
  @HttpCode(500)
  errorPage(){
    return 'Error route';
  }
  @Get('ticket/:num')
  getNumber(@Param ('num', ParseIntPipe) num: number){
    console.log(typeof num);
    return num + 14;
  }
  @Get('active/:status')
  isUserActive(@Param ('status', ParseBoolPipe) status: number){
    console.log(typeof status);
    return status;
  }

  @Get('greet')
  @UseGuards(AuthGuard)
  greet(@Query(ValidauserPipe) query: {name: string, age:  number}){
    console.log(query.name);
    console.log(query.age);
    return `Hello ${query.name}, you are ${query.age} years old`;
  }

}