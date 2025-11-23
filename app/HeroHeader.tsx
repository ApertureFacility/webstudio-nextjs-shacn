"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function HeroHeader() {
  return (
    <header className="bg-linear-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between py-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-blue-600 text-white rounded-md w-10 h-10 flex items-center justify-center text-lg font-bold shadow-md">
                С
              </div>
              <div>
                <div className="text-lg font-semibold">Создание Сайтов</div>
                <div className="text-sm text-slate-500">под ключ</div>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <Link href="#services" className="hover:text-slate-900">
              Услуги
            </Link>
            <Link href="#cases" className="hover:text-slate-900">
              Кейсы
            </Link>
            <Link href="#prices" className="hover:text-slate-900">
              Цены
            </Link>
            <Link href="#about" className="hover:text-slate-900">
              О нас
            </Link>
            <Link href="#contacts" className="hover:text-slate-900">
              Контакты
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-sm text-slate-500">Работаем</span>
              <a
                href="tel:+71234567890"
                className="text-sm font-medium text-slate-800"
              >
                +7 (123) 456-78-90
              </a>
            </div>
            <Button asChild>
              <Link href="#contact" className="whitespace-nowrap">
                Заказать сайт
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-12 lg:py-20">
          <div className="lg:col-span-7">
            <Badge className="mb-4">Под ключ · От идеи до запуска</Badge>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900">
              Создание сайтов под ключ — быстро, красиво, эффективно
            </h1>

            <p className="mt-6 text-lg text-slate-600 max-w-2xl">
              Мы делаем интернет‑представительство, которое продаёт: лендинги,
              корпоративные сайты, интернет‑магазины и сложные веб‑приложения.
              Дизайн, верстка, интеграции и поддержка — всё в едином пакете.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-3">
              <Button asChild size="lg">
                <Link href="#contact">Получить бесплатную консультацию</Link>
              </Button>

              <Button variant="ghost" asChild>
                <Link href="#cases">Посмотреть кейсы</Link>
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-md">
              <Card className="p-4">
                <CardContent className="p-0">
                  <div className="text-sm text-slate-600">
                    Среднее время разработки
                  </div>
                  <div className="text-xl font-semibold">2–4 недели</div>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardContent className="p-0">
                  <div className="text-sm text-slate-600">Гарантия</div>
                  <div className="text-xl font-semibold">6 месяцев</div>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardContent className="p-0">
                  <div className="text-sm text-slate-600">Запуск</div>
                  <div className="text-xl font-semibold wrap-break-word">
                    Оптимизированный SEO
                  </div>
                </CardContent>
              </Card>
            </div>


            <form action="#contact" className="mt-8 max-w-md">
              <label className="sr-only">Email</label>
              <div className="flex gap-2">
                <Input
                  placeholder="Ваш e‑mail или телефон"
                  aria-label="contact"
                />
                <Button type="submit">Получить КП</Button>
              </div>
            </form>
          </div>


          <div className="lg:col-span-5">
            <div className="relative w-full h-80 sm:h-96 lg:h-80 rounded-2xl overflow-hidden shadow-lg bg-linear-to-br from-slate-50 to-white border border-slate-100">

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <svg
                  width="120"
                  height="120"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7z"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.08"
                  />
                  <path
                    d="M7 14h10M7 10h10M7 6h10"
                    stroke="#0f172a"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="text-center">
                  <div className="text-lg font-semibold">
                    Полный цикл разработки
                  </div>
                  <div className="text-sm text-slate-500">
                    UI/UX · React/Next.js · SEO · Поддержка
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
