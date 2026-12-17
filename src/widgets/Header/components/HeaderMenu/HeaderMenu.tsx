"use client"

import classNames from "classnames"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { navigation as menuItems } from "@/shared/config/navigation"
import { isActivePath } from "@/shared/lib/isActivePath"

import "./HeaderMenu.scss"

const HeaderMenu = () => {
  const pathname = usePathname()

  return (
    <nav className="header-menu" aria-label="Основная навигация">
      <ul className="header-menu__list">
        {menuItems.map(({ label, href, activePaths = [] }) => {
          const isActive = [href, ...activePaths].some((path) =>
            isActivePath(pathname, path),
          )

          return (
            <li className="header-menu__item" key={href}>
              <Link
                className={classNames("header-menu__link", {
                  "is-active": isActive,
                })}
                href={href}
                aria-current={
                  pathname === href ? "page" : isActive ? "true" : undefined
                }
                onClick={() => {
                  if (pathname === href) window.scrollTo({ top: 0 })
                }}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default HeaderMenu
