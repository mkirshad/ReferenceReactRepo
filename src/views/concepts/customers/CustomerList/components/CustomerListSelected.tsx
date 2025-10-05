import { useState } from 'react'
import StickyFooter from '@/components/shared/StickyFooter'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Avatar from '@/components/ui/Avatar'
import Tooltip from '@/components/ui/Tooltip'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import RichTextEditor from '@/components/shared/RichTextEditor'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import Tag from '@/components/ui/Tag'
import useCustomerList from '../hooks/useCustomerList'
import { TbChecks } from 'react-icons/tb'

const tailwindClassMap: Record<string, string> = {
    'H.DR': 'bg-zinc-600 text-zinc-50',
    'DOM PRO': 'bg-purple-900 text-purple-100',
    'None': 'bg-red-900 text-red-100',
    'INTL:INTL;RETAIL': 'bg-blue-900 text-blue-100',
    'DOT COM': 'bg-teal-900 text-teal-100',
    "INTL:INT'L;PROF": 'bg-green-800 text-green-100',
    'DOM RETAIL': 'bg-yellow-600 text-yellow-100',
    'DOM CLOSEOUT': 'bg-orange-900 text-orange-100',
    'DOM PROF. RETAIL': 'bg-stone-800 text-stone-100',
}

const CustomerListSelected = () => {
    const {
        selectedCustomer,
        customerList,
        mutate,
        customerListTotal,
        setSelectAllCustomer,
    } = useCustomerList()

    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [sendMessageDialogOpen, setSendMessageDialogOpen] = useState(false)
    const [sendMessageLoading, setSendMessageLoading] = useState(false)

    const handleDelete = () => setDeleteConfirmationOpen(true)

    const handleCancel = () => setDeleteConfirmationOpen(false)

    const handleConfirmDelete = () => {
        const newCustomerList = customerList.filter((customer) => {
            return !selectedCustomer.some(
                (selected) => selected.id === customer.id,
            )
        })
        setSelectAllCustomer([])
        mutate(
            {
                list: newCustomerList,
                total: customerListTotal - selectedCustomer.length,
            },
            false,
        )
        setDeleteConfirmationOpen(false)
    }

    const handleSend = () => {
        setSendMessageLoading(true)
        setTimeout(() => {
            toast.push(
                <Notification type="success">Message sent!</Notification>,
                { placement: 'top-center' },
            )
            setSendMessageLoading(false)
            setSendMessageDialogOpen(false)
            setSelectAllCustomer([])
        }, 500)
    }

    return (
        <>
            {selectedCustomer.length > 0 && (
                <StickyFooter
                    className="flex items-center justify-between py-4 bg-white dark:bg-gray-800"
                    stickyClass="-mx-4 sm:-mx-8 border-t border-gray-200 dark:border-gray-700 px-8"
                    defaultClass="container mx-auto px-8 rounded-xl border border-gray-200 dark:border-gray-600 mt-4"
                >
                    <div className="container mx-auto">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2">
                                <span className="text-lg text-primary">
                                    <TbChecks />
                                </span>
                                <span className="font-semibold flex items-center gap-1">
                                    <span className="heading-text">
                                        {selectedCustomer.length} Customers
                                    </span>
                                    <span>selected</span>
                                </span>
                            </span>

                            <div className="flex items-center">
                                <Button
                                    size="sm"
                                    className="ltr:mr-3 rtl:ml-3"
                                    type="button"
                                    customColorClass={() =>
                                        'border-error ring-1 ring-error text-error hover:border-error hover:ring-error hover:text-error'
                                    }
                                    onClick={handleDelete}
                                >
                                    Delete
                                </Button>
                                <Button
                                    size="sm"
                                    variant="solid"
                                    onClick={() => setSendMessageDialogOpen(true)}
                                >
                                    Message
                                </Button>
                            </div>
                        </div>
                    </div>
                </StickyFooter>
            )}

            <ConfirmDialog
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Remove customers"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>Are you sure you want to remove these customers? This action can't be undone.</p>
            </ConfirmDialog>

            <Dialog
                isOpen={sendMessageDialogOpen}
                onRequestClose={() => setSendMessageDialogOpen(false)}
                onClose={() => setSendMessageDialogOpen(false)}
            >
                <h5 className="mb-2">Send Message</h5>
                <p className="mb-4">Send message to the following customers:</p>

                {/* Selected Customer Info */}
                <div className="space-y-2 mb-6">
                    {selectedCustomer.map((customer) => (
                        <div
                            key={customer.id}
                            className="flex flex-wrap items-center gap-3 bg-gray-50 dark:bg-gray-700 p-3 rounded border border-gray-200 dark:border-gray-600"
                        >
                            <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                                #{customer.row_num}
                            </div>
                            <div className="text-sm font-medium">{customer.name}</div>
                            <div className="text-sm text-gray-500">{customer.AllAddress}</div>
                            <Tag
                                className={`px-2 py-1 rounded text-xs font-semibold ${tailwindClassMap[customer.Class] || 'bg-gray-200 text-gray-900'}`}
                            >
                                {customer.Class}
                            </Tag>
                            <div className="text-sm text-gray-600 dark:text-gray-300">{customer.DefaultSalesman}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">{customer.GroupName}</div>
                        </div>
                    ))}
                </div>

                <RichTextEditor content={''} />

                <div className="ltr:justify-end flex items-center gap-2 mt-4">
                    <Button
                        size="sm"
                        onClick={() => setSendMessageDialogOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        size="sm"
                        variant="solid"
                        loading={sendMessageLoading}
                        onClick={handleSend}
                    >
                        Send
                    </Button>
                </div>
            </Dialog>
        </>
    )
}

export default CustomerListSelected
