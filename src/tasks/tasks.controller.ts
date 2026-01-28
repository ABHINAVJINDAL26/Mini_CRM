import { Controller, Get, Post, Patch, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Tasks')
@ApiBearerAuth()
@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post()
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Create a new task (Admin only)' })
    @ApiResponse({ status: 201, description: 'Task created successfully' })
    @ApiResponse({ status: 404, description: 'Customer or assigned user not found' })
    @ApiResponse({ status: 400, description: 'Assigned user is not an employee' })
    @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
    async create(@Body() createTaskDto: CreateTaskDto) {
        return this.tasksService.create(createTaskDto);
    }

    @Get()
    @Roles(Role.ADMIN, Role.EMPLOYEE)
    @ApiOperation({ summary: 'Get tasks (Admin: all, Employee: assigned only)' })
    @ApiResponse({ status: 200, description: 'Returns list of tasks' })
    async findAll(@CurrentUser() user: any) {
        return this.tasksService.findAll(user.userId, user.role);
    }

    @Patch(':id/status')
    @Roles(Role.ADMIN, Role.EMPLOYEE)
    @ApiOperation({ summary: 'Update task status' })
    @ApiResponse({ status: 200, description: 'Task status updated successfully' })
    @ApiResponse({ status: 404, description: 'Task not found' })
    @ApiResponse({ status: 403, description: 'Forbidden - Employee can only update own tasks' })
    async updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateTaskStatusDto: UpdateTaskStatusDto,
        @CurrentUser() user: any,
    ) {
        return this.tasksService.updateStatus(id, user.userId, user.role, updateTaskStatusDto);
    }
}
