import { Controller } from '@nestjs/common';
import { ShoppingCartService } from './shopping-cart.service';

@Controller('shopping-card')
export class ShoppingCartController {
  constructor(private readonly shoppingCartService: ShoppingCartService) {}
}
