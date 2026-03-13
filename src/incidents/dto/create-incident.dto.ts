import { IsIn, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateIncidentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  code: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  category: string;

  @IsString()
  @IsIn(['Low', 'Medium', 'High', 'Critical'])
  priority: string;

  @IsString()
  @IsIn(['Open', 'In Progress', 'Resolved', 'Closed'])
  status: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  assignedTo: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  reportedBy: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  asset: string;
}