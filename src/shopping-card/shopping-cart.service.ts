import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cart } from './entities/cart.entity';
import { Repository, In } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';
import { User } from 'src/auth/entities/user.entity';
import { CartItemResponseDto, CartResponseDto } from './dto/shopping-cart.dto';
import { Product } from 'src/products/entities';
import { CartStatus } from './enum/cart-status.enum';

@Injectable()
export class ShoppingCartService {

    constructor(
        @InjectRepository(Cart) private readonly cartRepository:Repository<Cart>,
        @InjectRepository(CartItem) private readonly cartItemRepository:Repository<CartItem>,
        @InjectRepository(Product) private readonly productRepository:Repository<Product>
    ){

    }

    async getActiveCart(user:User):Promise<CartResponseDto>{
        try{
          
            //Get the active cart plus items
            const activeCart = await this.cartRepository.findOne({
                where:{
                    user:{id:user.id},
                    status: CartStatus.ACTIVE
                },
                relations:{
                    cartItems:{
                        product:{
                            images:true,
                            sizeStocks:true   
                        }
                    }
                }
            });

         if(!activeCart || activeCart.cartItems.length === 0){
            return {
                id: activeCart?.id ?? null,
                items: [],
                totalItems: 0,
                totalAmount: 0,
                hasAnyStockIssue: false,
            };
         }
            let totalItems = 0;
            let totalAmount = 0;
            let hasAnyStockIssue = false;

            const items:CartItemResponseDto[] = activeCart.cartItems.map((item)=>{
                const product = item.product
                const isProductAvailable = Boolean(product && product.isActive);
                const sizeStock = isProductAvailable
                ? product.sizeStocks.find((s) => s.size === item.size)
                : undefined;

                const availableStock = sizeStock ? sizeStock.stock : 0;
             
                const hasStockIssue = !isProductAvailable || item.quantity > availableStock;

                if (hasStockIssue) {
                    hasAnyStockIssue = true;
                }

                const unitPrice = product ? Number(product.price) : 0;
                const subtotal = Number((unitPrice * item.quantity).toFixed(2));

                totalItems += item.quantity;
                totalAmount += subtotal;


                return{
                    id: item.id,
                    productId: product?.id ?? '',
                    title: product?.title ?? 'Product not available',
                    image: product?.images?.[0]?.url ?? '', 
                    size: item.size,
                    unitPrice,
                    quantity: item.quantity,
                    subtotal,
                    availableStock,
                    hasStockIssue,
                }

            });

             return {
                id: activeCart.id,
                items,
                totalItems,
                totalAmount,
                hasAnyStockIssue,
            };


        }catch(error){
            this.handleDBErrors(error);
        }
    } 
    private handleDBErrors( error: any ): never {
            
        if ( error.code === '23505' ) 
        throw new BadRequestException( error.detail );
        console.log(error)
        throw new InternalServerErrorException('Please check server logs');
        
    }
}
