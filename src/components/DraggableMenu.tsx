import React, { useState, useRef } from 'react'

// Type for menu items with drag state
interface MenuItem {
  label: string
  icon: string
  key: string
  dragState?: {
    isDragging: boolean
    previousKey: string | null
    overKey: string | null
  }
}

// Type for menu category
interface MenuCategory {
  key: string
  label: string
  icon: string
  items: MenuItem[]
}

// Helper to get drag data from data attribute
const getDragData = (e: React.DragEvent) => {
  const dataTransfer = e.dataTransfer
  if (dataTransfer.types.includes('text/plain')) {
    return dataTransfer.getData('text/plain')
  }
  return null
}

// DraggableMenu - wraps menu categories with drag capability
const DraggableMenu: React.FC<{
  categories: MenuCategory[]
  onReorder: (reordered: MenuCategory[]) => void
}> = ({ categories, onReorder }) => {
  const [order, setOrder] = useState(categories.map((cat) => cat.key))

  const handleDragStart = (e: React.DragEvent, key: string) => {
    e.dataTransfer!.setData('text/plain', key)
    e.dataTransfer!.effectAllowed = 'move'

    setOrder((prev) => {
      const newOrder = [...prev]
      const fromIndex = newOrder.indexOf(key)
      // Store the index being dragged
      ;(e.currentTarget as HTMLElement).dataset.fromIndex = fromIndex.toString()
      return newOrder
    })
  }

  const handleDragOver = (e: React.DragEvent, targetKey: string) => {
    e.preventDefault()
    e.dataTransfer!.dropEffect = 'move'

    setOrder((prev) => {
      const newOrder = [...prev]
      const fromIndex = parseInt(
        (e.currentTarget as HTMLElement).dataset.fromIndex || '-1'
      )
      const toIndex = newOrder.indexOf(targetKey)

      if (fromIndex >= 0 && toIndex >= 0 && fromIndex !== toIndex) {
        ;[newOrder[fromIndex], newOrder[toIndex]] = [
          newOrder[toIndex],
          newOrder[fromIndex],
        ]
      }
      return newOrder
    })
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.currentTarget.dataset.overKey = 'true'
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.dataset.overKey = 'false'
  }

  const handleDrop = (e: React.DropEvent, targetKey: string) => {
    e.preventDefault()
    const fromIndex = parseInt(
      (e.currentTarget as HTMLElement).dataset.fromIndex || '-1'
    )
    const toIndex = parseInt(order.indexOf(targetKey))

    if (fromIndex >= 0 && toIndex >= 0 && fromIndex !== toIndex) {
      const newOrder = [...order]
      ;[newOrder[fromIndex], newOrder[toIndex]] = [newOrder[toIndex], newOrder[fromIndex]]
      onReorder(
        categories.map((cat) => ({
          ...cat,
          key: newOrder.find((k) => cat.items.some((it) => it.key === k)) || cat.key,
        }))
      )
    }
    ;(e.currentTarget as HTMLElement).dataset.overKey = 'false'
  }

  // Render draggable categories
  const renderedCategories = order.map((key) => {
    const category = categories.find((c) => c.key === key)
    if (!category) return null

    return (
      <details
        key={category.key}
        style={{
          margin: '1rem 0',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <summary
          style={{
            background: '#f8f9fa',
            padding: '0.75rem 1rem',
            cursor: 'grab',
            userSelect: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
          onDragStart=(e) => handleDragStart(e, category.key)
          onDragOver=(e) => handleDragOver(e, category.key)
          onDragEnter=(e) => handleDragEnter(e)
          onDragLeave=(e) => handleDragLeave(e)
          onDrop=(e) => handleDrop(e, category.key)
        >
          <span
            style={{
              width: '2rem',
              fontSize: '1.2rem',
              userSelect: 'none',
            }>
              {category.icon}
            </span>
            <span style={{ flexGrow: 1, color: '#1e293b' }}>
              {category.label}
              <span
                style={{
                  background: '#d1d5db',
                  width: '1.5rem',
                  height: '1.5rem',
                  borderRadius: '3px',
                  textAlign: 'center',
                  lineHeight: '1.5',
                  userSelect: 'none',
                  marginLeft: 'auto',
                }}>
                ✋
              </span>
            </span>
          </summary>
          {/* Render items within this category with drag handles */}
          {category.items.map((item) => (
            <div
              key={item.key}
              style={{
                padding: '0.5rem 1rem',
                borderBottom: '1px solid #f3f4f6',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                userSelect: 'none',
              }
              onDragStart=(e) => handleDragStart(e, item.key)
              onDragOver=(e) => handleDragOver(e, item.key)
              onDragEnter=(e) => handleDragEnter(e)
              onDragLeave=(e) => handleDragLeave(e)
              onDrop=(e) => handleDrop(e, item.key)
            >
              <span
                style={{
                  width: '1.5rem',
                  fontSize: '1rem',
                  userSelect: 'none',
                  color: '#6b7280',
                }>
                {item.icon}
              </span>
              <span style={{ flexGrow: 1, color: '#1e293b' }}>{item.label}</span>
            </div>
          ))}
          <div
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.75rem',
              color: '#6b7280',
              borderTop: '1px solid #f3f4f6',
            }>
              Drag to reorder
            </div>
          )}
        </summary>
      </details>
    )
  })

  // If no categories found
  if (renderedCategories.length === 0) {
    return <p style={{ padding: '2rem', color: '#6b7280' }}>No menus found</p>
  }

  return <>{renderedCategories}</>
}

// Main App wrapper that uses DraggableMenu
export default DraggableMenu