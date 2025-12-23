export default defineEventHandler(async (event) => {
    const query = getQuery(event).q as string
    const config = useRuntimeConfig()
    const tmdbToken = config.AccessToken

    if (!query) {
        return { results: [] }
    }

    if (!tmdbToken) {
        throw createError({
            statusCode: 500,
            statusMessage: 'TMDB Access Token is not configured'
        })
    }

    try {
        const response = await $fetch('https://api.themoviedb.org/3/search/movie', {
            headers: {
                Authorization: `Bearer ${tmdbToken}`,
                accept: 'application/json'
            },
            params: {
                query,
                language: 'en-US',
                page: 1,
                include_adult: false
            }
        })

        return response
    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.response?.statusText || 'Failed to search movies from TMDB'
        })
    }
})
