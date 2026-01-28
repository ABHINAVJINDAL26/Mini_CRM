import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { Role } from '@prisma/client';

@Injectable()
export class TasksService {
    constructor(private prisma: PrismaService) { }

    async create(createTaskDto: CreateTaskDto) {
        const { assignedTo, customerId, ...taskData } = createTaskDto;

        // Verify that the assigned user exists and is an EMPLOYEE
        const assignedUser = await this.prisma.user.findUnique({
            where: { id: assignedTo },
        });

        if (!assignedUser) {
            throw new NotFoundException(`User with ID ${assignedTo} not found`);
        }

        if (assignedUser.role !== Role.EMPLOYEE) {
            throw new BadRequestException('Tasks can only be assigned to employees');
        }

        // Verify that the customer exists
        const customer = await this.prisma.customer.findUnique({
            where: { id: customerId },
        });

        if (!customer) {
            throw new NotFoundException(`Customer with ID ${customerId} not found`);
        }

        // Create the task
        return this.prisma.task.create({
            data: {
                ...taskData,
                assignedToId: assignedTo,
                customerId,
            },
            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                customer: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
            },
        });
    }

    async findAll(userId: number, userRole: Role) {
        const where = userRole === Role.EMPLOYEE ? { assignedToId: userId } : {};

        return this.prisma.task.findMany({
            where,
            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                customer: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async updateStatus(taskId: number, userId: number, userRole: Role, updateTaskStatusDto: UpdateTaskStatusDto) {
        const task = await this.prisma.task.findUnique({
            where: { id: taskId },
        });

        if (!task) {
            throw new NotFoundException(`Task with ID ${taskId} not found`);
        }

        // If user is EMPLOYEE, they can only update their own tasks
        if (userRole === Role.EMPLOYEE && task.assignedToId !== userId) {
            throw new ForbiddenException('You can only update tasks assigned to you');
        }

        return this.prisma.task.update({
            where: { id: taskId },
            data: { status: updateTaskStatusDto.status },
            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                customer: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
            },
        });
    }
}
