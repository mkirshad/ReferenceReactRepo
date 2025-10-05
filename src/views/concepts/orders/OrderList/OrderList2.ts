import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import Button from '@/components/ui/Button'
import { TbCloudDownload, TbPlus, TbTrash, TbEye, TbSearch } from 'react-icons/tb'
import { CSVLink } from 'react-csv'
import DebouceInput from '@/components/shared/DebouceInput'
import Tag from '@/components/ui/Tag'
import Tooltip from '@/components/ui/Tooltip'
import DataTable from '@/components/shared/DataTable'
import cloneDeep from 'lodash/cloneDeep'
import dayjs from 'dayjs'
import { NumericFormat } from 'react-number-format'
import type { ColumnDef, OnSortParam } from '@/components/shared/DataTable'
import type { TableQueries } from '@/@types/common'

// Dummy data for demonstration
const orderList = []
const orderListTotal = 0
const tableData: TableQueries = { pageIndex: 1, pageSize: 10, sort: null, query: '' }
const isLoading = false
const setTableData = (data: TableQueries) => {}

const OrderList = () => {
    const navigate = useNavigate()

    const orderStatusColor: Record<number, { label: string; bgClass: string; textClass: string }> = {
        0: { label: 'Paid', bgClass: 'bg-success-subtle', textClass: 'text-success' },
        1: { label: 'Pending', bgClass: 'bg-warning-subtle', textClass: 'text-warning' },
        2: { label: 'Failed', bgClass: 'bg-error-subtle', textClass: 'text-error' },
    }

    const columns: ColumnDef<any>[] = useMemo(() => [
        {
            header: 'Order',
            accessorKey: 'id',
            cell: (props) => (
                <span
                    className="cursor-pointer font-bold heading-text hover:text-primary"
                    onClick={() => navigate(`/concepts/orders/order-details/${props.row.original.id}`)}
                >
                    #{props.row.original.id}
                </span>
            ),
        },
        {
            header: 'Date',
            accessorKey: 'date',
            cell: (props) => (
                <span className="font-semibold">
                    {dayjs.unix(props.row.original.date).format('DD/MM/YYYY')}
                </span>
            ),
        },
        {
            header: 'Customer',
            accessorKey: 'customer',
            cell: (props) => <span className="font-semibold">{props.row.original.customer}</span>,
        },
        {
            header: 'Status',
            accessorKey: 'status',
            cell: (props) => {
                const status = props.row.original.status
                return (
                    <Tag className={orderStatusColor[status].bgClass}>
                        <span className={`capitalize font-semibold ${orderStatusColor[status].textClass}`}>
                            {orderStatusColor[status].label}
                        </span>
                    </Tag>
                )
            },
        },
        {
            header: 'Payment Method',
            accessorKey: 'paymentMehod',
            cell: (props) => {
                const { paymentMehod, paymentIdendifier } = props.row.original
                const imageMap = {
                    visa: '/img/others/img-8.png',
                    master: '/img/others/img-9.png',
                    paypal: '/img/others/img-10.png',
                }
                return (
                    <span className="flex items-center gap-2">
                        {imageMap[paymentMehod] && (
                            <img
                                className="max-h-[20px]"
                                src={imageMap[paymentMehod]}
                                alt={paymentMehod}
                            />
                        )}
                        <span className="font-semibold">{paymentIdendifier}</span>
                    </span>
                )
            },
        },
        {
            header: 'Total',
            accessorKey: 'totalAmount',
            cell: (props) => (
                <NumericFormat
                    className="heading-text font-bold"
                    displayType="text"
                    value={(Math.round(props.row.original.totalAmount * 100) / 100).toFixed(2)}
                    prefix={"$"}
                    thousandSeparator={true}
                />
            ),
        },
        {
            header: '',
            id: 'action',
            cell: (props) => (
                <div className="flex justify-end text-lg gap-1">
                    <Tooltip wrapperClass="flex" title="View">
                        <span
                            className="cursor-pointer p-2"
                            onClick={() => navigate(`/concepts/orders/order-details/${props.row.original.id}`)}
                        >
                            <TbEye />
                        </span>
                    </Tooltip>
                    <Tooltip wrapperClass="flex" title="Delete">
                        <span className="cursor-pointer p-2 hover:text-red-500">
                            <TbTrash />
                        </span>
                    </Tooltip>
                </div>
            ),
        },
    ], [])

    const handleSetTableData = (data: TableQueries) => {
        setTableData(data)
    }

    const handlePaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        handleSetTableData(newTableData)
    }

    const handleSelectChange = (value: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageSize = Number(value)
        newTableData.pageIndex = 1
        handleSetTableData(newTableData)
    }

    const handleSort = (sort: OnSortParam) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value
        const newTableData = cloneDeep(tableData)
        newTableData.query = val
        newTableData.pageIndex = 1
        setTableData(newTableData)
    }

    return (
        <Container>
            <AdaptiveCard>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <h3>Orders</h3>
                        <div className="flex flex-col md:flex-row gap-3">
                            <CSVLink className="w-full" filename="customerList.csv" data={orderList}>
                                <Button icon={<TbCloudDownload className="text-xl" />} className="w-full">
                                    Download
                                </Button>
                            </CSVLink>
                            <Button
                                variant="solid"
                                icon={<TbPlus className="text-xl" />}
                                onClick={() => navigate('/concepts/orders/order-create')}
                            >
                                Add new
                            </Button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <DebouceInput
                            placeholder="Search"
                            suffix={<TbSearch className="text-lg" />}
                            onChange={handleInputChange}
                        />
                        {/* Filter component can go here */}
                    </div>
                    <DataTable
                        columns={columns}
                        data={orderList}
                        noData={!isLoading && orderList.length === 0}
                        skeletonAvatarColumns={[0]}
                        skeletonAvatarProps={{ width: 28, height: 28 }}
                        loading={isLoading}
                        pagingData={{
                            total: orderListTotal,
                            pageIndex: tableData.pageIndex as number,
                            pageSize: tableData.pageSize as number,
                        }}
                        onPaginationChange={handlePaginationChange}
                        onSelectChange={handleSelectChange}
                        onSort={handleSort}
                    />
                </div>
            </AdaptiveCard>
        </Container>
    )
}

export default OrderList
