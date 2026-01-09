import { ReactNode } from 'react'

interface CardProps {
  title: string
  description: string
  icon?: ReactNode
  className?: string
  categories?: string[]
}

export default function Card({ title, description, icon, className = '', categories = [] }: CardProps) {
  return (
    <div
      className={`glass rounded-3xl p-10 border border-shark/10 hover:border-shark/20 transition-all duration-300 ${className}`}
    >
      {icon && (
        <div className="mb-6 text-scienceBlue text-4xl">{icon}</div>
      )}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map((category, index) => (
            <span
              key={index}
              className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-scienceBlue/10 text-scienceBlue border border-scienceBlue/20"
            >
              {category}
            </span>
          ))}
        </div>
      )}
      <h3 className="text-2xl font-bold text-shark mb-4">{title}</h3>
      <p className="text-shark/70 text-lg leading-relaxed">{description}</p>
    </div>
  )
}

