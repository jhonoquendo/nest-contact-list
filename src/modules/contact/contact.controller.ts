import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ContactService } from './contact.service';
import type { IRequestAuth } from '../auth/request-auth';
import { JwtGuard } from '../auth/guards/jwt-auth.guard';
import { CreateContactDto } from './dto/create-contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @UseGuards(JwtGuard)
  @Get('/')
  async getAll(@Request() req: IRequestAuth) {
    return await this.contactService.getAllContactByUser(req.user.userId);
  }

  @UseGuards(JwtGuard)
  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number) {
    return await this.contactService.getContactById(id);
  }

  @UseGuards(JwtGuard)
  @Post('/')
  async create(@Request() req: IRequestAuth, @Body() body: CreateContactDto) {
    return await this.contactService.createContact(req.user.userId, body);
  }

  @UseGuards(JwtGuard)
  @Put('/:id')
  async editContact(@Param('id', ParseIntPipe) id:number, @Body() body: CreateContactDto){
    return await this.contactService.updateContact(id, body);
  }

  @UseGuards(JwtGuard)
  @Delete('/:id')
  async deleteContact(@Param('id', ParseIntPipe) id: number){
    return await this.contactService.deleteContact(id);
  }
}
