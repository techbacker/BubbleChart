export const data = [ 
    { name: 'Technology', revenue: 850, growth: 25, marketShare: 120 }, 
    { name: 'Healthcare', revenue: 650, growth: 15, marketShare: 90 }, 
    { name: 'Finance', revenue: 750, growth: 18, marketShare: 100 }, 
    { name: 'Retail', revenue: 450, growth: 12, marketShare: 70 }, 
    { name: 'Energy', revenue: 550, growth: 8, marketShare: 85 }, 
    { name: 'Manufacturing', revenue: 600, growth: 10, marketShare: 95 }, 
    { name: 'Media', revenue: 350, growth: 22, marketShare: 60 } 
];


export const fetchBubbleData = async () => {
    try {
        // simulate fetch async data from api
        await new Promise (resolve => setTimeout(resolve, 300));
        return data;
    } catch (error) {
        console.error('Failed to fetch bubble data:', error)
        throw error;
    }
}

