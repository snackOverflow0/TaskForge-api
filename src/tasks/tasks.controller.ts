import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(
    private tasksService: TasksService,
  ) {}

  @Post()
  create(
    @Body() dto: CreateTaskDto,
    @GetUser() user: any
  ) {
    return this.tasksService.create(
      dto,
      user.sub,
    );
  }

  @Get()
  findAll(
    @GetUser() user: any,
    @Query('page') page?: string,
    @Query('search') search?: string,
    @Query('completed') completed?: string,
    @Query('sort') sort?: string,
  ) {
    return this.tasksService.findAll(
      user.sub,
      page,
      search,
      completed,
      sort
    );
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @GetUser() user: any
  ) {
    return this.tasksService.findOne(
      +id,
      user.sub,
    );
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateTaskDto,
    @GetUser() user: any
  ) {
    return this.tasksService.update(
      +id,
      dto,
      user.sub,
    );
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @GetUser() user: any
  ) {
    return this.tasksService.remove(
      +id,
      user.sub,
    );
  }
}