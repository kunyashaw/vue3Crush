import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useInfoList } from '../composables/useInfoList'

describe('useInfoList Composable', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('应当具有正确的初始状态', () => {
    const { performanceList, isLoading } = useInfoList()
    
    expect(performanceList.value).toHaveLength(4)
    expect(isLoading.value).toBe(false)
  })

  it('computed: totalRevenue 应当能正确汇总所有 revenue', () => {
    const { totalRevenue } = useInfoList()
    
    expect(totalRevenue.value).toBeCloseTo(795500.7)
  })

  it('action: fetchLatestPerformance 应当能正确切换加载状态并更新第一条数据', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)

    const { performanceList, isLoading, fetchLatestPerformance } = useInfoList()
    const initialRevenue = performanceList.value[0]?.revenue ?? 0

    expect(isLoading.value).toBe(false)

    const promise = fetchLatestPerformance()
    expect(isLoading.value).toBe(true)

    await vi.runAllTimersAsync()
    await promise

    expect(isLoading.value).toBe(false)
    expect(performanceList.value[0]?.revenue).toBeCloseTo(initialRevenue + 500)
  })
})
