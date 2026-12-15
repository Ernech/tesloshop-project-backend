import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsUUID, Min } from "class-validator";



export class AddItemToShoppingCardDto{

    @IsOptional()
    @IsUUID()
    @ApiProperty({name:'cardId',description:'Card id optional',example:'dc47a12f-f1c7-4498-965e-8b44b9dfd0ab'})
    cardId?:string;

    @IsNotEmpty()
    @IsUUID()
    @ApiProperty({name:'productId',description:'ProductId',example:'c47a12f-f1c7-4498-965e-8b44b9dfd0ab'})
    productId:string;

    @IsNumber()
    @Min(1)
    @ApiProperty({name:'quantity',description:'Quantity of the product'})
    quantity:number

}

export class ShoppingCardItemDto{

    cardItemId:string;

    productTitle:string;

    productDescription:string;

    productPrice:string;

    productQuantity:number;

    totalItem:number;

}

export class ShoppingCardResponseDto{

    cardId:string;

    totalCharge:number;

    items:ShoppingCardItemDto[];

}