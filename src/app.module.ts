import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RecipeModule } from './recipe/recipe.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from './recipe/entity';

@Module({
  imports: [
    RecipeModule,
     TypeOrmModule.forRoot({
      entities: [Recipe],
      type: 'postgres',
      host: 'db.smart-hulk.docker',
      port: 5432,
      username: 'myuser',
      password: 'mypassword',
      database: 'meal',
      autoLoadEntities: true,
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
