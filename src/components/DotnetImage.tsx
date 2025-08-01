'use client'

import React, { useState } from 'react'
import Image, { ImageLoaderProps } from 'next/image'
import clsx from 'clsx'

const BASE_IMAGE_API_ROUTE = process.env.NEXT_PUBLIC_IMAGE_BASE_URL

const imageLoader = ({ src, width, quality }: ImageLoaderProps) => {
  let url = `${BASE_IMAGE_API_ROUTE}${src}`
  const queryParams = new URLSearchParams()

  if (width) queryParams.append('w', width.toString())
  if (quality) queryParams.append('q', quality.toString())

  if (queryParams.toString()) {
    url += `?${queryParams.toString()}`
  }

  return url
}

interface DotnetImageProps {
  fileId: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  rounded?: 'full' | 'md' | 'none'
  skeleton?: boolean
  fallbackText?: string
}

export default function DotnetImage({
  fileId,
  alt,
  width = 100,
  height = 100,
  className,
  priority = false,
  rounded = 'none',
  skeleton = true,
  fallbackText = 'No Image',
}: DotnetImageProps) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  if (!fileId || error) {
    return (
      <div
        className={clsx(
          'flex items-center justify-center bg-gray-200 text-gray-500 text-sm',
          className,
          {
            'rounded-full': rounded === 'full',
            'rounded-md': rounded === 'md',
          }
        )}
        style={{ width, height }}
      >
        {fallbackText}
      </div>
    )
  }

  return (
    <div
      style={{ width, height }}
      className={clsx('relative overflow-hidden', className, {
        'rounded-full': rounded === 'full',
        'rounded-md': rounded === 'md',
      })}
    >
      {skeleton && loading && (
        <div className="absolute inset-0 animate-pulse bg-gray-300 dark:bg-gray-700 rounded" />
      )}

      <Image
        loader={imageLoader}
        src={fileId}
        alt={alt}
        width={width}
        height={height}
        className="object-cover w-full h-full"
        priority={priority}
        onLoadingComplete={() => setLoading(false)}
        onError={() => {
          setLoading(false)
          setError(true)
        }}
      />
    </div>
  )
}
