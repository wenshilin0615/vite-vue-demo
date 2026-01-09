/**
 * 盒子eic分割映射
 */
export const BOX_EIC_SPLIT_MAP = {
  instrument: 0, // 产品小类
  pair: 1, // 货币对
} as const

export const DEFAULT_INSTRUMENT = 'FXSPOT' as const

type EicMapKey = keyof typeof BOX_EIC_SPLIT_MAP
type EicData = Record<EicMapKey, string>

/**
 * 盒子拼接Eic
 * @param {Object} data 数据
 * @returns {String} eic
 */
export const setBoxEicBaseData = (data: Partial<EicData> = {}, eicMap = BOX_EIC_SPLIT_MAP) => {
  const eicArr: string[] = []
  for (const key in eicMap) {
    const index = eicMap[key as EicMapKey]
    eicArr[index] = data[key as EicMapKey] || ''
  }
  return eicArr.join('#')
}

/**
 * 盒子拆分Eic
 * @param {String} eic 盒子eic
 * @returns {Object} eic基本信息
 */
export const splitBoxEicBaseData = (eic = '', eicMap = BOX_EIC_SPLIT_MAP): Partial<EicData> => {
  const eicArr = typeof eic === 'string' ? eic?.split('#') : []
  const data: Partial<EicData> = {}
  if (eicArr.length) {
    for (const key in eicMap) {
      const index = eicMap[key as EicMapKey]
      data[key as EicMapKey] = eicArr[index]
    }
  }
  return data
}
