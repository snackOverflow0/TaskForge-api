import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { GetUser } from 'src/common/decorators/get-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  create(
    @Body() dto: CreateProjectDto,
    @GetUser() user: any
  ) {
    return this.projectsService.create(
      dto,
      user.sub
    );
  }

  @Get()
  findAll(@GetUser() user: any) {
    return this.projectsService.findAll(
      user.sub
    );
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @GetUser() user: any
  ) {
    return this.projectsService.findOne(
      +id,
      user.sub
    );
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProjectDto,
    @GetUser() user: any
  ) {
    return this.projectsService.update(
      +id,
      dto,
      user.sub
    );
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @GetUser() user: any
  ) {
    return this.projectsService.remove(
      +id,
      user.sub
    );
  }
}
