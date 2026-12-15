interface NavigationItem {
  label: string
  href: string
}

export const navigation: NavigationItem[] = [
  { label: "Главная", href: "/" },
  { label: "Каталог", href: "/catalog" },
  { label: "Закладки", href: "/bookmarks" },
  { label: "Новости", href: "/news" },
]
