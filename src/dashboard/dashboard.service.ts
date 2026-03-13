import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incident } from '../incidents/entities/incident.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Incident)
    private readonly incidentsRepository: Repository<Incident>,
  ) {}

  async getSummary() {
    const incidents = await this.incidentsRepository.find({
      order: { createdAt: 'DESC' },
    });

    const totalIncidents = incidents.length;
    const openIncidents = incidents.filter((item) => item.status === 'Open').length;
    const inProgressIncidents = incidents.filter(
      (item) => item.status === 'In Progress',
    ).length;
    const resolvedIncidents = incidents.filter(
      (item) => item.status === 'Resolved',
    ).length;
    const closedIncidents = incidents.filter(
      (item) => item.status === 'Closed',
    ).length;
    const criticalIncidents = incidents.filter(
      (item) => item.priority === 'Critical',
    ).length;

    const completedIncidents = resolvedIncidents + closedIncidents;

    const resolutionRate = totalIncidents
      ? Math.round((completedIncidents / totalIncidents) * 100)
      : 0;

    const criticalRate = totalIncidents
      ? Math.round((criticalIncidents / totalIncidents) * 100)
      : 0;

    const recentIncidents = incidents.slice(0, 5);

    const workloadMap = new Map<string, number>();

    for (const incident of incidents) {
      const currentCount = workloadMap.get(incident.assignedTo) ?? 0;
      workloadMap.set(incident.assignedTo, currentCount + 1);
    }

    const workload = Array.from(workloadMap.entries())
      .map(([name, tickets]) => ({
        name,
        tickets,
        percent: totalIncidents ? Math.round((tickets / totalIncidents) * 100) : 0,
      }))
      .sort((a, b) => b.tickets - a.tickets)
      .slice(0, 4);

    const statusBreakdown = [
      { label: 'Open', total: openIncidents, tone: 'warning' },
      { label: 'In Progress', total: inProgressIncidents, tone: 'primary' },
      { label: 'Resolved', total: resolvedIncidents, tone: 'success' },
      { label: 'Closed', total: closedIncidents, tone: 'neutral' },
    ];

    return {
      totalIncidents,
      openIncidents,
      inProgressIncidents,
      resolvedIncidents,
      closedIncidents,
      criticalIncidents,
      resolutionRate,
      criticalRate,
      recentIncidents,
      workload,
      statusBreakdown,
    };
  }
}