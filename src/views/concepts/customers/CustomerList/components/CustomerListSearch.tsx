import { forwardRef } from 'react'
import DebouceInput from '@/components/shared/DebouceInput'
import { TbSearch } from 'react-icons/tb'

type CustomerListSearchProps = {
    onInputChange: (value: string) => void
}

const CustomerListSearch = forwardRef<
    HTMLInputElement,
    CustomerListSearchProps
>((props, ref) => {
    const { onInputChange } = props

    return (
        <DebouceInput
            ref={ref}
            placeholder="Quick search..."
            suffix={<TbSearch className="text-lg" />}
            onChange={(e) => {
                const val = e.target.value
                if (val.length >= 2 || val.length === 0) {
                    onInputChange(val)
                }
            }}
        />
    )
})

CustomerListSearch.displayName = 'CustomerListSearch'

export default CustomerListSearch
