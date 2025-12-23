export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig()
    const tmdbToken = config.AccessToken

    if (!tmdbToken) {
        throw createError({
            statusCode: 500,
            statusMessage: 'TMDB Access Token is not configured in runtimeConfig'
        })
    }

    const page = getQuery(event).page || '1'

    try {
        const response = await $fetch('https://api.themoviedb.org/3/discover/movie', {
            headers: {
                Authorization: `Bearer ${tmdbToken}`,
                accept: 'application/json'
            },
            params: {
                include_adult: 'false',
                include_video: 'true',
                language: 'en-US',
                page,
                sort_by: 'popularity.desc'
            }
        })

        return response
    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.response?.statusText || 'Failed to fetch movies from TMDB'
        })
    }
})
