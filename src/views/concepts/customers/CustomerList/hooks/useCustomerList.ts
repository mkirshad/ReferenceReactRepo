import { useEffect, useState, useMemo } from "react"
import { useCustomerListStore } from "../store/customerListStore"

export default function useCustomerList() {
    const {
        tableData,
        filterData,
        setTableData,
        selectedCustomer,
        setSelectedCustomer,
        setSelectAllCustomer,
        setFilterData,
    } = useCustomerListStore((state) => state)

    const [tableS, setTableS] = useState<any>(localStorage.getItem("tableS") ? JSON.parse(localStorage.getItem("tableS")!) : "")
    const [classS, setClassS] = useState(localStorage.getItem("classS") || "All")
    const [limitS, setLimitS] = useState(Number(localStorage.getItem("limitS")) || 2000)
    const [offsetS, setOffsetS] = useState(Number(localStorage.getItem("offsetS")) || 0)
    const [nameAddressS, setNameAddress] = useState(localStorage.getItem("nameAddressS") || "")
    const [loading, setLoading] = useState(false)
    const [firstTime, setFirstTime] = useState(true)

    const api = {
        base_url: "https://crm-api-y43twlsd2a-uc.a.run.app/",
        customer_listing: "customer_listing",
    }

    useEffect(() => {
        const api_call = async () => {
            if (localStorage.getItem("session_id") === null) return

            if (firstTime && tableS !== "") {
                setFirstTime(false)
                return
            }

            setLoading(true)
            try {
                const res = await fetch(api.base_url + api.customer_listing, {
                    method: "POST",
                    body: JSON.stringify({
                        limit: limitS,
                        offset: offsetS,
                        class: classS,
                        nameAddress: nameAddressS,
                    }),
                    headers: {
                        "Content-type": "application/json; charset=UTF-8",
                        Authorization: "bearer " + localStorage.getItem("session_id"),
                    },
                })
                const data = await res.json()

                if (data.status === "success") {
                    const dataset = data.result_json.table
                    setTableS(dataset)
                    localStorage.setItem("tableS", JSON.stringify(dataset))
                }
            } catch (err) {
                console.error("Fetch Error:", err)
            } finally {
                setFirstTime(false)
                setLoading(false)
            }
        }

        api_call()
    }, [limitS, offsetS, classS, nameAddressS]) // ✅ only re-run when dependencies change

    const customerList = useMemo(() => {
        let rows = tableS?.tbody || []

        // In-memory filtering
        rows = rows.filter((item: any) => {
            const matchClass =
                !filterData.class || item.Class === filterData.class

            const matchSearch =
                !tableData.query ||
                item.name?.toLowerCase().includes(tableData.query.toLowerCase()) ||
                item.AllAddress?.toLowerCase().includes(tableData.query.toLowerCase())

            return matchClass && matchSearch
        })

        // In-memory sorting
        if (tableData.sort?.order && tableData.sort?.key) {
            const { key, order } = tableData.sort

            rows = rows.slice().sort((a, b) => {
                const valA = a[key]?.toString().toLowerCase() || ''
                const valB = b[key]?.toString().toLowerCase() || ''

                if (valA < valB) return order === 'asc' ? -1 : 1
                if (valA > valB) return order === 'asc' ? 1 : -1
                return 0
            })
        }

        return rows
    }, [tableS, filterData, tableData])

    const customerListTotal = tableS?.dataset_count || 0

    return {
        customerList,
        customerListTotal,
        loading,
        tableData,
        filterData,
        setTableData,
        selectedCustomer,
        setSelectedCustomer,
        setSelectAllCustomer,
        setFilterData,
        setLimitS,
        setOffsetS,
        setNameAddress,
        setClassS,
    }
}
