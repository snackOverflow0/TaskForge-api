import { 
  Injectable,
  ForbiddenException,
  UnauthorizedException,
  NotFoundException
} from '@nestjs/common';

import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  create(
    dto: CreateProjectDto,
    userId: number
  ) {
    return this.prisma.project.create({
      data: {
        title: dto.title,
        description: dto.description,
        userId
      }
    })
  }

  findAll(userId: number) {
    return this.prisma.project.findMany({
      where: { userId }
    })
  }

  async findOne(
    id: number,
    userId: number
  ) {
    const project = 
      await this.prisma.project.findUnique({
        where: {
          id
        }
      })

    if (!project) {
      throw new NotFoundException(
        'Project not found'
      )
    }

    if (project.userId !== userId) {
      throw new ForbiddenException(
        'Access denied'
      )
    }

    return project
  }

  async update(
    id: number,
    dto: UpdateProjectDto,
    userId: number
  ) {
    await this.findOne(id, userId)

    return this.prisma.project.update({
      where: { id },

      data: dto
    })
  }

  async remove(
    id: number,
    userId: number
  ) {
    await this.findOne(id, userId)
    
    return this.prisma.project.delete({
      where: { id }
    })
  }
}
