import { Product } from "src/products/entities";
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Cart } from "./cart.entity";
import { ProductSize } from "src/products/enums/product-size.enum";


@Entity('cart_item')
@Index(['cart', 'product', 'size'], { unique: true })
export class CartItem {
  @PrimaryGeneratedColumn('uuid', { name: 'cart_item_id' })
  id: string;

  @Column({ name: 'quantity', type: 'int' })
  quantity: number;

  @Column({
    name: 'size',
    type: 'enum',
    enum: ProductSize,
  })
  size: ProductSize;

  @ManyToOne(() => Cart, (cart) => cart.cartItems, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cart_id', referencedColumnName: 'id' })
  cart: Cart;

  @ManyToOne(() => Product, (product) => product.cartItems)
  @JoinColumn({ name: 'product_id', referencedColumnName: 'id' })
  product: Product;
}