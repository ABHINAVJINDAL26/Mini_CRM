import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class CustomersService {
    constructor(private prisma: PrismaService) { }

    async create(createCustomerDto: CreateCustomerDto) {
        try {
            return await this.prisma.customer.create({
                data: createCustomerDto,
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const field = (error.meta?.target as string[])?.[0];
                    throw new ConflictException(`${field} already exists`);
                }
            }
            throw error;
        }
    }

    async findAll(page: number = 1, limit: number = 10, search?: string) {
        const skip = (page - 1) * limit;

        const where: Prisma.CustomerWhereInput = search
            ? {
                OR: [
                    { name: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                    { company: { contains: search, mode: 'insensitive' } },
                ],
            }
            : {};

        const [data, totalRecords] = await Promise.all([
            this.prisma.customer.findMany({
                skip,
                take: limit,
                where,
                orderBy: {
                    createdAt: 'desc',
                },
            }),
            this.prisma.customer.count({ where }),
        ]);

        const totalPages = Math.ceil(totalRecords / limit);

        return {
            page,
            limit,
            totalRecords,
            totalPages,
            data,
        };
    }

    async findOne(id: number) {
        const customer = await this.prisma.customer.findUnique({
            where: { id },
        });

        if (!customer) {
            throw new NotFoundException(`Customer with ID ${id} not found`);
        }

        return customer;
    }

    async update(id: number, updateCustomerDto: UpdateCustomerDto) {
        // Check if customer exists
        await this.findOne(id);

        try {
            return await this.prisma.customer.update({
                where: { id },
                data: updateCustomerDto,
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const field = (error.meta?.target as string[])?.[0];
                    throw new ConflictException(`${field} already exists`);
                }
            }
            throw error;
        }
    }

    async remove(id: number) {
        // Check if customer exists
        await this.findOne(id);

        await this.prisma.customer.delete({
            where: { id },
        });

        return { message: `Customer with ID ${id} deleted successfully` };
    }
}
