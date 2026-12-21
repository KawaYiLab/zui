import type { PropType } from 'vue'
import type { ZenlessSize } from '@src/types'
import { oneOf } from '@src/utils'
import { zenlessSizes } from '../constants'
import { radioModes, radioShapes, type RadioMode, type RadioShape } from './constants'

export const radioProps = {
  modelValue: [String, Number, Boolean],
  value: [String, Number],
  disabled: Boolean,
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  mode: {
    type: String as PropType<RadioMode>,
    default: 'radio',
    validator: oneOf(radioModes)
  },
  name: String,
  shape: {
    type: String as PropType<RadioShape>,
    default: 'label',
    validator: oneOf(radioShapes)
  },
  indeterminate: Boolean,
  label: [String, Number]
}


const { mode: _mode, shape: _shape, ...radioItemProps } = radioProps
export { radioItemProps }

export const radioGroupProps = {
  disabled: Boolean,
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  min: Number,
  max: Number,
  mode: {
    type: String as PropType<RadioMode>,
    default: 'radio',
    validator: oneOf(radioModes)
  },
  direction: {
    type: String as PropType<'horizontal' | 'vertical'>,
    default: 'horizontal',
    validator: oneOf(['horizontal', 'vertical'])
  },
  gap: [String, Number]
}


const { mode: _groupMode, ...radioGroupItemProps } = radioGroupProps
export { radioGroupItemProps }
