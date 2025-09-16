export const calculateScales = (data) => {
    const revenue = data.map(d => d.revenue)
    const growths = data.map(d => d.growth)
    const marketShares = data.map(d => d.marketShares)

    return {
        xMin: Math.min(...revenue),
        xMax: Math.max(...revenue),
        yMin: Math.min(...growths),
        yMax: Math.max(...growths),
        sizeMin: Math.min(...marketShares),
        sizeMax: Math.max(...marketShares),
    }
}