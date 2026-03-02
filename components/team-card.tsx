"use client"

import Image from "next/image"
import { useState } from "react"

interface TeamCardProps {
  name: string
  role: string
  photo: string
  expertise: string
  details: string
}

export function TeamCard({
  name,
  role,
  photo,
  expertise,
  details,
}: TeamCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={photo}
          alt={`Portrait of ${name}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-end bg-primary/80 p-6 transition-opacity duration-300"
          style={{ opacity: expanded ? 1 : 0 }}
        >
          <p className="text-sm leading-relaxed text-primary-foreground/90">
            {details}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-1 p-6">
        <h3 className="font-serif text-lg font-bold text-foreground">{name}</h3>
        <p className="text-sm font-medium text-accent">{role}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {expertise}
        </p>
      </div>
    </div>
  )
}
