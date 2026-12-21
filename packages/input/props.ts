import type { CSSProperties, InputHTMLAttributes, PropType } from 'vue'
import type { ZenlessSize } from '@src/types'
import { oneOf } from '@src/utils/index'
import { zenlessSizes } from '../constants'

export const inputProps = {
  type: {
    type: String,
    default: 'text'
  },
  name: String,
  disabled: Boolean,
  rows: [String, Number],
  tabindex: [String, Number],
  maxlength: [String, Number],
  minlength: [String, Number],
  placeholder: String,
  clearable: Boolean,
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  prefixIcon: String,
  suffixIcon: String,
  autocomplete: {
    type: String,
    default: 'off'
  },
  autofocus: Boolean,
  readonly: Boolean,
  textAlign: String as PropType<CSSProperties['textAlign']>,
  autoSize: Boolean,
  id: String,
  ariaLabel: String,
  ariaInvalid: [Boolean, String] as PropType<InputHTMLAttributes['aria-invalid']>,
  inputmode: String as PropType<InputHTMLAttributes['inputmode']>,
  enterkeyhint: String as PropType<InputHTMLAttributes['enterKeyHint']>
}


const { type: _type, prefixIcon: _prefixIcon, suffixIcon: _suffixIcon, clearable: _clearable, ...textareaOwnProps } = inputProps
export const textareaProps = textareaOwnProps

