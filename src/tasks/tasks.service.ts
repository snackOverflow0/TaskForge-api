import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { contains } from 'class-validator';

@Injectable()
export class TasksService {
  constructor(
    private prisma: PrismaService
  ) {}

  async create(
    dto: CreateTaskDto,
    userId: number,
  ) {
    const project =
      await this.prisma.project.findUnique({
        where: {
          id: dto.projectId,
        },
      });

    if (!project) {
      throw new NotFoundException(
        'Project not found',
      );
    }

    if (project.userId !== userId) {
      throw new ForbiddenException(
        'Access denied',
      );
    }

    return this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        completed: dto.completed ?? false,
        projectId: dto.projectId,
      },
    });
  }

  async findAll(
    userId: number,
    page = '1',
    search = '',
    completed?: string,
    sort = 'desc'
  ) {
    const limit = 5
    const skip = 
      (parseInt(page) - 1) * limit

    return this.prisma.task.findMany({
      where: {
        project: {
          userId
        },

        title: {
        contains: search,
        mode: 'insensitive'
        },

        ...(completed !== undefined && {
          completed: 
          completed === 'true'
        })
      },

      orderBy: {
        createdAt:
          sort === 'asc'
            ? 'asc'
            : 'desc'
      },

      skip,

      take: limit,

      include: {
        project: true
      }
    })
  }

  async findOne(
    id: number,
    userId: number
  ) {
    const task = 
      await this.prisma.task.findUnique({
        where: { id },

        include: {
          project : true
        }
      })

    if (!task) {
      throw new NotFoundException(
        'Task not found'
      )
    }

    if (task.project.userId !== userId) {
      throw new ForbiddenException (
        'Access denied'
      )
    }
    
    return task
  }

  async update(
    id: number,
    dto: UpdateTaskDto,
    userId: number
  ) {
    await this.findOne(id, userId)

    return this.prisma.task.update({
      where: {
        id
      },

      data: dto
    })
  }

  async remove(
    id: number,
    userId
  ) {
    await this.findOne(id, userId)

    return this.prisma.task.delete({
      where: {
        id
      }
    })
  }
}
