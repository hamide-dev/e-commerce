import { IsUUID, IsNumber, IsPositive } from 'class-validator';

export class CreatePaymentDto {
  @IsUUID()
  orderId: string;

  @IsNumber()
  @IsPositive()
  amount: number;
}