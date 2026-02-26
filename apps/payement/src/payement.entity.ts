import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  orderId: string; 

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column()
  status: string; 

  @Column({ nullable: true })
  transactionId: string; 

  @CreateDateColumn()
  createdAt: Date;
}