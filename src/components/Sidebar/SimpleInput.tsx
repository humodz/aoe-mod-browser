import { type PrimitiveAtom, useAtom } from 'jotai'

interface SimpleInputProps<
  T extends string | number,
> extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string
  atom: PrimitiveAtom<T>
  transform?: (event: React.ChangeEvent<HTMLInputElement>) => T
}

export function SimpleInput<T extends string | number>(props: SimpleInputProps<T>) {
  const { atom, transform, ...rest } = props
  const [value, setValue] = useAtom(atom)

  const t = transform ?? ((v) => v.target.value as T)

  return (
    <input
      {...rest}
      type="text"
      autoComplete="off"
      value={value}
      onChange={(e) => setValue(t(e))}
    />
  )
}
