import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsInt, IsPositive, IsUUID, Max, Min } from "class-validator";
import { ProductSize } from "src/products/enums/product-size.enum";



export class AddCartItemDto {
    @ApiProperty({
        description: 'Product ID to be added',
        example: '550e8400-e29b-41d4-a716-446655440000',
    })
    @IsUUID('4', { message: 'Product ID must be a valid UUID' })
    productId: string;

    @ApiProperty({
        description: 'Selected Size',
        enum: ProductSize,
        example: ProductSize.M,
    })
    @IsEnum(ProductSize, { message: 'Selected Size is not valid' })
    size: ProductSize;

    @ApiProperty({
        description: 'Number of units to add',
        example: 1,
        minimum: 1,
        maximum: 20,
        default: 1,
    })
    @IsInt({ message: 'Quantity must be an integer' })
    @IsPositive({ message: 'Quantity must be dreater than 0' })
    @Min(1)
    @Max(20, { message: 'You cannot add more than 20 units per transaction.' })
    quantity: number = 1;
}

export class UpdateCartItemDto {
    @ApiProperty({
        description: 'New item quantity (if 0 will be deleted from the cart)',
        example: 2,
        minimum: 0,
        maximum: 20,
    })
    @IsInt({ message: 'Quantity must be an integer' })
    @Min(0, { message: 'Quantity cannot be a negative number' })
    @Max(20, { message: 'You cannot take more than 20 units of the same item.' })
    quantity: number;
}

export class CartItemResponseDto {
  @ApiProperty({ example: '7b9e8400-e29b-41d4-a716-446655440111' })
  id: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  productId: string;

  @ApiProperty({ example: 'Chaqueta Bomber Negra' })
  title: string;

  @ApiProperty({ example: 'https://tu-cdn.com' })
  image: string;

  @ApiProperty({ enum: ProductSize, example: ProductSize.M })
  size: ProductSize;

  @ApiProperty({ example: 49.99 })
  unitPrice: number;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 99.98 })
  subtotal: number;

  @ApiProperty({
    description: 'Stock availabel for this size',
    example: 5,
  })
  availableStock: number;

  @ApiProperty({
    description: 'True if the quantity in cart exceeds the current stockl',
    example: false,
  })
  hasStockIssue: boolean;
}

export class CartResponseDto {
  @ApiProperty({ example: '9a1e8400-e29b-41d4-a716-446655440222', nullable: true })
  id: string | null;

  @ApiProperty({ type: [CartItemResponseDto] })
  items: CartItemResponseDto[];

  @ApiProperty({ description: 'Total number of garments, calculated by summing the quantities', example: 3 })
  totalItems: number;

  @ApiProperty({ description: 'Total sum in USD', example: 149.97 })
  totalAmount: number;

  @ApiProperty({
    description: 'Indicate if any item has stock issues before proceeding to Stripe',
    example: false,
  })
  hasAnyStockIssue: boolean;
}