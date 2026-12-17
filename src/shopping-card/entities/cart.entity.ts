import { User } from "src/auth/entities/user.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { CartStatus } from "../enum/cart-status.enum";
import { CartItem } from "./cart-item.entity";


@Entity('cart')
export class Cart{

    @PrimaryGeneratedColumn('uuid',{name:'cart_id'})
    id:string;

    @Column({name:'status',default:CartStatus.ACTIVE})
    status:CartStatus;

    
    @CreateDateColumn({
        name: 'created_at',
        type: 'timestamp', 
        default: () => 'CURRENT_TIMESTAMP'
    })
    createdAt: Date;

    @ManyToOne(()=>User,(user)=>user.cards, { onDelete:'CASCADE' })
    @JoinColumn({name:'user_id',referencedColumnName:'id'})
    user:User;

    @OneToMany(()=>CartItem,(cardItem)=>cardItem.cart)
    cartItems:CartItem[];

}