import { notFound } from "next/navigation"

import { getAnimeById } from "@/entities/anime"
import { AnimePage } from "@/views/anime"

const resolveAnime = async (params: PageProps<"/anime/[id]">["params"]) => {
  const { id } = await params
  return getAnimeById(id) ?? notFound()
}

export async function generateMetadata({ params }: PageProps<"/anime/[id]">) {
  const { title, description } = await resolveAnime(params)
  return { title, description }
}

export default async function Page({ params }: PageProps<"/anime/[id]">) {
  return <AnimePage anime={await resolveAnime(params)} />
}
