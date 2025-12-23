export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')
    const config = useRuntimeConfig()
    const tmdbToken = config.AccessToken

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Movie ID is required'
        })
    }

    if (!tmdbToken) {
        throw createError({
            statusCode: 500,
            statusMessage: 'TMDB Access Token is not configured'
        })
    }

    try {
        const response = await $fetch(`https://api.themoviedb.org/3/movie/${id}`, {
            headers: {
                Authorization: `Bearer ${tmdbToken}`,
                accept: 'application/json'
            },
            params: {
                append_to_response: 'videos',
                language: 'en-US'
            }
        })

        return response
    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.response?.statusText || 'Failed to fetch movie details from TMDB'
        })
    }
})
