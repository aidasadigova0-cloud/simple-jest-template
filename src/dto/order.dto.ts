export class OrderDto {
  status: string;
  courierId: number;
  customerName: string;
  customerPhone: string;
  comment: string;
  id: number;

  constructor(
    status: string = 'OPEN',
    courierId: number = 1,
    customerName: string = 'John',
    customerPhone: string = '12345678',
    comment: string = 'Test order',
    id: number = 1
  ) {
    this.status = status;
    this.courierId = courierId;
    this.customerName = customerName;
    this.customerPhone = customerPhone;
    this.comment = comment;
    this.id = id;
  }
}
