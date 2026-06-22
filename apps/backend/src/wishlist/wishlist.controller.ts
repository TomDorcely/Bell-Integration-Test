import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import type { WishlistItem } from './wishlist-item.type';
import { AddToWishlistDto } from './add-to-wishlist.dto';

@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  findAll(): WishlistItem[] {
    return this.wishlistService.findAll();
  }

  @Post()
  add(@Body() dto: AddToWishlistDto): WishlistItem {
    return this.wishlistService.add(dto.productId);
  }

  @Delete(':productId')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('productId', ParseIntPipe) productId: number): void {
    this.wishlistService.remove(productId);
  }
}
