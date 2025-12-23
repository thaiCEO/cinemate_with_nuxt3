export default defineEventHandler(async (event) => {
    const page = getQuery(event).page || '1'
    const config = useRuntimeConfig()
    const tmdbToken = config.AccessToken

    if (!tmdbToken) {
        throw createError({
            statusCode: 500,
            statusMessage: 'TMDB Access Token is not configured in runtimeConfig'
        })
    }

    try {
        const response = await $fetch('https://api.themoviedb.org/3/trending/all/day', {
            headers: {
                Authorization: `Bearer ${tmdbToken}`,
                accept: 'application/json'
            },
            params: {
                language: 'en-US',
                page
            }
        })

        return response
    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.response?.statusText || 'Failed to fetch trending content from TMDB'
        })
    }
})
