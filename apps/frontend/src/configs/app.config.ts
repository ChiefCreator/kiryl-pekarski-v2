import { APP_FULL_NAME, APP_NAME } from "@kiryl-pekarski/shared/constants/app";
import { AUTHOR } from "./author.config";

export const APP = {
  title: APP_NAME,
  fullTitle: APP_FULL_NAME,
  name: AUTHOR.position,
  url: process.env.NEXT_PUBLIC_CLIENT_URL ?? "http://localhost:3000",
  description:
    "Я Fullstack Developer с опытом создания стильных, производительных, анимированных и доступных веб-приложений и сайтов на базе современных технологий.",
  author: AUTHOR.name,
  category: "web development",
};
