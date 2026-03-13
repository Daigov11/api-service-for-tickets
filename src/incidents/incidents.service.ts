import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { UpdateIncidentDto } from './dto/update-incident.dto';
import { Incident } from './entities/incident.entity';

@Injectable()
export class IncidentsService {
  constructor(
    @InjectRepository(Incident)
    private readonly incidentsRepository: Repository<Incident>,
  ) {}

  async create(createIncidentDto: CreateIncidentDto) {
    const incident = this.incidentsRepository.create(createIncidentDto);
    return await this.incidentsRepository.save(incident);
  }

  async findAll() {
    return await this.incidentsRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    const incident = await this.incidentsRepository.findOne({
      where: { id },
    });

    if (!incident) {
      throw new NotFoundException('Incidencia no encontrada');
    }

    return incident;
  }

  async update(id: number, updateIncidentDto: UpdateIncidentDto) {
    await this.findOne(id);
    await this.incidentsRepository.update(id, updateIncidentDto);
    return await this.findOne(id);
  }

  async remove(id: number) {
    const incident = await this.findOne(id);
    await this.incidentsRepository.remove(incident);

    return {
      message: 'Incidencia eliminada correctamente',
    };
  }
}