import {
  IsString,
  IsBoolean,
  IsInt,
  IsOptional
} from 'class-validator'

export class CreateTaskDto {
  @IsString()
  title!: string

  @IsString()
  description!: string

  @IsBoolean()
  @IsOptional()
  completed?: boolean

  @IsInt()
  projectId!: number
}
