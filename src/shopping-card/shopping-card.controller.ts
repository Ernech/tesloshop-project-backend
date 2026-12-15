import { Controller } from '@nestjs/common';
import { ShoppingCardService } from './shopping-card.service';

@Controller('shopping-card')
export class ShoppingCardController {
  constructor(private readonly shoppingCardService: ShoppingCardService) {}
}
