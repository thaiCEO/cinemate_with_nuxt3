import type { Movie, Series } from '~/types/tmdb'

type FavoriteItem = (Movie | Series) & { media_type: 'movie' | 'tv' }

export const useFavorites = () => {
    const favorites = useState<FavoriteItem[]>('favorites', () => [])

    // Priority: Initialize from localStorage on client side
    if (process.client) {
        const stored = localStorage.getItem('cinemate_favorites')
        if (stored) {
            favorites.value = JSON.parse(stored)
        }
    }

    const saveToStorage = () => {
        if (process.client) {
            localStorage.setItem('cinemate_favorites', JSON.stringify(favorites.value))
        }
    }

    const isFavorite = (id: number) => {
        return favorites.value.some(item => item.id === id)
    }

    const toggleFavorite = (item: Movie | Series, type: 'movie' | 'tv') => {
        const index = favorites.value.findIndex(f => f.id === item.id)
        if (index > -1) {
            favorites.value.splice(index, 1)
        } else {
            favorites.value.push({ ...item, media_type: type })
        }
        saveToStorage()
    }

    return {
        favorites,
        isFavorite,
        toggleFavorite
    }
}
