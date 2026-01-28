import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { TaskStatus } from '@prisma/client';

export class CreateTaskDto {
    @ApiProperty({ example: 'Follow up with client' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'Call the client to discuss project requirements', required: false })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ example: 1, description: 'User ID of the employee to assign the task to' })
    @IsInt()
    @IsNotEmpty()
    assignedTo: number;

    @ApiProperty({ example: 1, description: 'Customer ID' })
    @IsInt()
    @IsNotEmpty()
    customerId: number;

    @ApiProperty({ enum: TaskStatus, example: TaskStatus.PENDING, required: false })
    @IsEnum(TaskStatus)
    @IsOptional()
    status?: TaskStatus;
}
