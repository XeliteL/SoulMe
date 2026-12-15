interface NavigationItem {
  label: string
  href: string
  activePaths?: string[]
}

export const navigation: NavigationItem[] = [
  { label: "Главная", href: "/" },
  { label: "Каталог", href: "/catalog", activePaths: ["/anime"] },
  { label: "Закладки", href: "/bookmarks" },
  { label: "Новости", href: "/news" },
]
