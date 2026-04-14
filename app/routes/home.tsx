import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { Header } from "../header/header";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Mi Portafolio" },
    { name: "description", content: "Bienvenido a mi Portafolio" },
  ];
}

export default function Home() {
  return <Header/>;
}
