// const prisma = new PrismaClient({
//   adapter: new PrismaPg({
//     connectionString:
//       'postgresql://myuser:mysecretpassword@localhost:5432/hiro_ai?schema=public',
//   }),
// });

import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';
import {
  PrismaClient,
  PlanGoal,
  Difficulty,
  GenderPreference,
} from '../src/generated/prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  }),
});

async function main() {
  // Optional wipe to guarantee clean upserts without duplication keys
  //   await prisma.workoutPlanExercises.deleteMany();
  //   await prisma.mealPlanItem.deleteMany();
  //   await prisma.mealItemIngredient.deleteMany();
  //   await prisma.exercise.deleteMany();
  //   await prisma.workoutPlan.deleteMany();
  //   await prisma.workoutPlanCategory.deleteMany();
  //   await prisma.ingredient.deleteMany();
  //   await prisma.mealItem.deleteMany();
  //   await prisma.mealPlan.deleteMany();
  //   await prisma.mealPlanCategory.deleteMany();

  const results = await prisma.workoutPlan.findMany({
    include: {
      category: {
        select: {
          id: true,
          name_ar: true,
          name_en: true,
        },
      },
      workoutPlanExercises: {
        select: {
          exercise: true,
        },
      },
    },
  });

  console.log(results);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
