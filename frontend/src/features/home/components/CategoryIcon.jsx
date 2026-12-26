import {
  Carrot,
  Cherry,
  Cookie,
  CupSoda,
  Flower2,
  LayoutGrid,
  Package,
} from "lucide-react"

const iconMap = {
  LayoutGrid,
  Cherry,
  Carrot,
  CupSoda,
  Cookie,
  Flower2,
  Package,
}

/** Render the Lucide icon for a category, using its `icon` name. */
export function CategoryIcon({ category, className, ...props }) {
  const Icon = iconMap[category?.icon] ?? Package
  return <Icon className={className} aria-hidden="true" {...props} />
}
