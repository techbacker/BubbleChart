import { useEffect, useMemo, useState } from "react"
import { fetchBubbleData } from "../data/mocks";
import { calculateScales } from "../utils/chart";

export const BubbleChart = ({ width, height, margin = { top: 40, right: 40, bottom: 80, left: 80 } }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const chartDimensions = useMemo(() => {
        const chartWidth = width - margin.left - margin.right;
        const chartHeight = height - margin.top - margin.bottom;
        return { chartWidth, chartHeight };
    }, [width, height, margin])

    const scales = useMemo(() => {
        if (data.length === 0) return null;

        const { xMin, xMax, yMin, yMax, sizeMin, sizeMax } = calculateScales(data);

        const xPadding = (xMax - xMin) * 0.1;
        const yPadding = (yMax - yMin) * 0.1;
        
        return {
            xScale: {
                min: xMin - xPadding,
                max: xMax + xPadding,
                range: chartDimensions.chartWidth,
            },
            yScale: {
                min: yMin - yPadding,
                max: yMax + yPadding,
                range: chartDimensions.chartHeight,
            },
            sizeScale: {
                min: sizeMin,
                max: sizeMax,
                minRadius: 20,
                maxRadius: 60,
            }
        }
    }, [data, chartDimensions])


    // generate axis ticks 
    const xTicks = [-4, -2, 0, 2, 4, 6];

    // generate axis ticks 
    const yTicks = [-2, 0, 2, 4,6,8,10,12];
    
    const transformedData = useMemo(() => {

    }, [data])
    
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true)
                const bubbleData = await fetchBubbleData();
                setData(bubbleData);
            } catch (error) {
                setError('Failed to load bubble chart data');
            } finally {
                setLoading(false)
            }
        }

        loadData();
    }, [])

    const centerX = chartDimensions.chartWidth / 2;
    const centerY = chartDimensions.chartHeight / 2;

    return (
        <div className="bubble-chart-container">
            <h2 className="chart-title">Revenue vs Growth vs Market Share</h2>

            <svg width={width} height={height} className="bubble-chart-svg">

                {/* grid lines */}
                <g className="grid-lines">
                    {/* vertical grid line */}
                    {xTicks.map((tick) => {
                        const xPos = margin.left + centerX + (tick / 6) * (chartDimensions.chartWidth / 2);
                        return (
                            <line
                                key={`x-grid-${tick}`}
                                x1={xPos}
                                y1={margin.top}
                                x2={xPos}
                                y2={margin.top = chartDimensions.chartHeight}
                                stroke="#f0f0f0"
                                strokeWidth="1"
                            />                              
                        )
                    })}

                    {yTicks.map((tick) => {
                        const yPos = margin.top + centerY - (tick / 8) * (chartDimensions.chartHeight / 2);
                        return (
                            <line 
                                key={`y-grid-${tick}`}
                                x1={margin.left}
                                y1={yPos}
                                x2={margin.left + chartDimensions.chartWidth}
                                y2={yPos}
                                stroke="#f0f0f0"
                                strokeWidth="1"
                            />
                        )
                    })}
                </g>
                
                
                {/* x-axis */}
                <g className="x-axis">
                    <line 
                        x1={margin.left}
                        y1={margin.top + centerY}
                        x2={margin.left + chartDimensions.chartWidth}
                        y2={margin.top + centerY}
                        stroke="#333"
                        strokeWidth="2"
                    />
                    {xTicks.map((tick) => {
                        const xPos = margin.left + centerX + (tick / 6) * (chartDimensions.chartWidth / 2);
                        return (
                            <g key={`x-tick-${tick}`}>
                                <line 
                                    x1={xPos}
                                    y1={margin.top + centerY - 5}
                                    x2={xPos}
                                    y2={margin.top + centerY + 5}
                                    stroke="#333"
                                    strokeWidth="2"
                                />
                                <text
                                    x={xPos}
                                    y={margin.top + centerY + 20}
                                    textAnchor="middle"
                                    className="axis-label"
                                >
                                    {tick}
                                </text>
                            </g>
                        )
                    })}
                </g>

                {/* y-axis */}
                {/* <g className="y-axis">
                    <line 
                        x1={margin.left + chartDimensions.chartWidth}
                        y1={margin.top}
                        x2={margin.left + chartDimensions.chartWidth}
                        y2={margin.top + chartDimensions.chartHeight}
                        stroke="#333"
                        strokeWidth="2"
                    />
                    {yTicks.map((tick) => {
                        const yPos = margin.top + centerY - (tick / 8) * (chartDimensions.chartHeight / 2);
                        return (
                            <g key={`y-tick-${tick}`}>
                                <line 
                                    x1={margin.left + chartDimensions.chartWidth - 5}
                                    y1={yPos}
                                    x2={margin.left + chartDimensions.chartWidth + 15}
                                    y2={yPos}
                                    stroke="#333"
                                    strokeWidth="2"
                                />
                                <text
                                    x={margin.left + chartDimensions.chartWidth + 15}
                                    y={yPos + 4}
                                    textAnchor="start"
                                    className="axis-label"
                                >
                                    {tick}
                                </text>
                            </g>
                        )
                    })}
                </g> */}

                {/* bubble */}
            </svg>
        </div>
    )
}
