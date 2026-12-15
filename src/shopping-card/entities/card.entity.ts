import { User } from "src/auth/entities/user.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { CardStatus } from "../enum/card-status.enum";


@Entity('card')
export class CardEntity{

    @PrimaryGeneratedColumn('uuid',{name:'card_id'})
    id:string;

    @Column({name:'status',default:CardStatus.ACTIVE})
    status:CardStatus;

    
    @CreateDateColumn({
        name: 'created_at',
        type: 'timestamp', 
        default: () => 'CURRENT_TIMESTAMP'
    })
    createdAt: Date;

    @ManyToOne(()=>User,(user)=>user.cards, { onDelete:'CASCADE' })
    @JoinColumn({name:'user_id',referencedColumnName:'id'})
    user:User;

}