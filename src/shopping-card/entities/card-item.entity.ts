import { Product } from "src/products/entities";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Card } from "./card.entity";


@Entity('card_item')
export class CardItem{

    @PrimaryGeneratedColumn('uuid',{name:'card_item_id'})
    id:string;

    @Column({name:'quantity',type:'int'})
    quantity:number;

    @ManyToOne(()=>Card,(card)=>card.cardItem)
    @JoinColumn({name:'card_id',referencedColumnName:'id'})
    card:Card;

    @ManyToOne(()=>Product,(product)=>product.cardItems)
    @JoinColumn({name:'product_id',referencedColumnName:'id'})
    product:Product;

}