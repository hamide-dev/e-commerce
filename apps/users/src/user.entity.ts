import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  userId: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false }) // On cache le password par défaut dans les requêtes
  password: string;

  @Column({ default: 'user' })
  role: string;
}