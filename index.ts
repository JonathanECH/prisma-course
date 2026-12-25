import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { Prisma, PrismaClient } from "./generated/prisma/client.js";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });

const prisma = new PrismaClient({
  adapter: adapter,
});

async function main() {
  //* Crear un usuario
  // const user = await prisma.user.create({
  //   data: {
  //     email: "julio@example.com",
  //     name: "Julio",
  //     lastname: "Pérez",
  //   },
  // });
  // console.log("Usuario creado:", user);

  //* Crear un post
  // const postUser = await prisma.post.create({
  //   data: {
  //     title: "Mi primer post",
  //     content: "Este es el contenido de mi primer post",
  //     authorId: 2,
  //   },
  // });
  // console.log("Post creado:", postUser);

  //* Crear un usuario con un post
  // const userWithPost = await prisma.user.create({
  //   data:{
  //     email: "Manolo@example.com",
  //     name: "Manolo",
  //     lastname: "Lopéz",
  //     posts: {
  //       create: {
  //         title: "Clase de Prisma",
  //         content: "Esta es la clase de Prisma",
  //       }
  //     }
  //   }
  // })
  // console.log("Usuario con post creado:", userWithPost);

  //* Consultar todos los usuarios
  // const users = await prisma.user.findMany();
  // console.log("Todos los usuarios:", users);

  //* Buscar un usuario
  // const user = await prisma.user.findFirst({
  //   where: {
  //     OR: [
  //       {name: "Kevyn"},
  //       {id: 3}
  //     ]
  //   }
  // });

  //! Eliminar un usuario
  // try {
  //   const user = await prisma.user.delete({
  //     where: {
  //       id: 100,
  //     },
  //   });
  //   console.log(`Usuario eliminado: ${user.name}`);
  // } catch (error) {
  //   if (
  //     error instanceof Prisma.PrismaClientKnownRequestError &&
  //     error.code === "P2025"
  //   ) {
  //     console.log("Usuario no encontrado");
  //   } else {
  //     console.error(error);
  //   }
  // }

  //* Actualizar un usuario
  // try {
  //   const user = await prisma.user.update({
  //     where: {
  //       id: 3,
  //     },
  //     data: {
  //       email: "pedro@example.com",
  //     },
  //   });
  //   console.log(`Usuario actualizado: ${user.email}`);
  // } catch (error) {
  //   if (
  //     error instanceof Prisma.PrismaClientKnownRequestError &&
  //     error.code === "P2025"
  //   ) {
  //     console.log("Usuario no encontrado");
  //   } else {
  //     console.error(error);
  //   }
  // }

  //* Actualizar varios usuarios
  // const updatedUsers = await prisma.user.updateMany({
  //   where: {
  //     status: false,
  //   },
  //   data: {
  //     status: true,
  //   },
  // });
  // console.log(`Usuarios actualizados: ${updatedUsers.count}`);

  //* Eliminar varios usuarios
  // const deletedUsers = await prisma.user.deleteMany({
  //   where: {
  //     status: false,
  //   },
  // });
  // console.log(`Usuarios eliminados: ${deletedUsers.count}`);

  //* Agregar un usuario si no existe, o actualizarlo si ya existe
  // const user = await prisma.user.upsert({
  //   where: { email: "prueba@example.com" },
  //   create: {
  //     email: "prueba@example.com",
  //     name: "Prueba",
  //     lastname: "Prueba",
  //   },
  //   update: {
  //     email: "mia@example.com",
  //     name: "Mia",
  //     lastname: "Kalifa",
  //   },
  // });
  // console.log("Usuario agregado o actualizado:", user);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
