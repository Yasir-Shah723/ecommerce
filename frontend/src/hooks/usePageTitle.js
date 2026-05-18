import { useEffect } from 'react'

export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | YASIRO` : 'YASIRO — Luxury Fashion & Lifestyle'
  }, [title])
}
