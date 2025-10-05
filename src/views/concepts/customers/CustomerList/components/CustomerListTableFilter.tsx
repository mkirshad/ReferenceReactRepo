import { useState } from 'react'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Form, FormItem } from '@/components/ui/Form'
import useCustomerList from '../hooks/useCustomerList'
import { TbFilter } from 'react-icons/tb'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'

const classOptions = [
    'H.DR',
    'DOM PRO',
    'None',
    'INTL:INTL;RETAIL',
    'DOT COM',
    "INTL:INT'L;PROF",
    'DOM RETAIL',
    'DOM CLOSEOUT',
    'DOM PROF. RETAIL',
]

const validationSchema = z.object({
    nameAddress: z.string().optional(),
    class: z.string().optional(),
})

type FormSchema = z.infer<typeof validationSchema>

const CustomerListTableFilter = () => {
    const [dialogIsOpen, setIsOpen] = useState(false)
    const { filterData, setFilterData } = useCustomerList()

    const { handleSubmit, reset, control } = useForm<FormSchema>({
        defaultValues: filterData,
        resolver: zodResolver(validationSchema),
    })

    const onSubmit = (values: FormSchema) => {
        setFilterData(values)
        setIsOpen(false)
    }

    return (
        <>
            <Button icon={<TbFilter />} onClick={() => setIsOpen(true)}>
                Filter
            </Button>

            <Dialog
                isOpen={dialogIsOpen}
                onClose={() => setIsOpen(false)}
                onRequestClose={() => setIsOpen(false)}
            >
                <h4 className="mb-4">Filter Customers</h4>

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <FormItem label="Customer Name / Address">
                        <Controller
                            name="nameAddress"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    type="text"
                                    autoComplete="off"
                                    placeholder="Search name or address"
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>

                    <FormItem label="Class">
                        <Controller
                            name="class"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    placeholder="Select class"
                                    options={classOptions.map((cls) => ({
                                        label: cls,
                                        value: cls,
                                    }))}
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>

                    <div className="flex justify-end items-center gap-2 mt-4">
                        <Button
                            type="button"
                            onClick={() => {
                                reset()
                                setFilterData({})
                            }}
                        >
                            Reset
                        </Button>
                        <Button type="submit" variant="solid">
                            Apply
                        </Button>
                    </div>
                </Form>
            </Dialog>
        </>
    )
}

export default CustomerListTableFilter
