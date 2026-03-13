import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'incidents' })
export class Incident {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 20 })
  code: string;

  @Column({ length: 150 })
  title: string;

  @Column({ length: 50 })
  category: string;

  @Column({ length: 20 })
  priority: string;

  @Column({ length: 30, default: 'Open' })
  status: string;

  @Column({ length: 80 })
  assignedTo: string;

  @Column({ length: 80 })
  reportedBy: string;

  @Column({ length: 100 })
  asset: string;

  @CreateDateColumn()
  createdAt: Date;
}