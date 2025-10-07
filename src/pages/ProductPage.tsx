"use client"

import type { ColumnDef, SortingState } from "@tanstack/react-table"
import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowUpDown, Trash } from "lucide-react"
import AddProductDialog from "./AddProductDialog"
import EditProductDialog from "./EditProductDialog"
import { Checkbox } from "@/components/ui/checkbox"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog"

import axios from "axios"
import { toast } from "sonner"

type Product = {
  id: number
  title: string
  price: number
  category: string
  thumbnail: string
}

const categoryColors: Record<string, string> = {
  beauty: "bg-indigo-100 text-indigo-700",
  fragrances: "bg-green-100 text-green-700",
  furniture: "bg-purple-100 text-purple-700",
  groceries: "bg-yellow-100 text-yellow-700",
  default: "bg-slate-100 text-slate-700",
}

export default function ProductTable() {
  const [data, setData] = React.useState<Product[]>([])
  const [loading, setLoading] = React.useState(true)
  const [search, setSearch] = React.useState("")
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [selectedRows, setSelectedRows] = React.useState<number[]>([])

  React.useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((json) => {
        setData(json.products)
        setLoading(false)
      })
  }, [])

  const filteredData = React.useMemo(() => {
    return data.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
  }, [data, search])

  const toggleSelectAll = () => {
    if (selectedRows.length === filteredData.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filteredData.map((item) => item.id))
    }
  }

  const toggleSelectRow = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const handleDeleteSelected = async () => {
    try {
      await Promise.all(
        selectedRows.map((id) =>
          axios.delete(`https://dummyjson.com/products/${id}`)
        )
      )
      setData((prev) => prev.filter((item) => !selectedRows.includes(item.id)))
      setSelectedRows([])
      toast.success("Produk terpilih berhasil dihapus.")
    } catch (err) {
      console.error("Delete failed:", err)
      toast.error("Gagal menghapus produk terpilih.")
    }
  }

  const columns: ColumnDef<Product>[] = [
    {
      id: "select",
      header: () => (
        <Checkbox
          checked={
            selectedRows.length === filteredData.length &&
            filteredData.length > 0
          }
          onCheckedChange={toggleSelectAll}
          aria-label="Pilih semua"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={selectedRows.includes(row.original.id)}
          onCheckedChange={() => toggleSelectRow(row.original.id)}
          aria-label="Pilih baris"
        />
      ),
      enableSorting: false,
    },
    {
      accessorKey: "title",
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="font-semibold flex items-center gap-1"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Judul <ArrowUpDown className="w-4 h-4" />
        </Button>
      ),
    },
    {
      accessorKey: "price",
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="font-semibold flex items-center gap-1"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Harga <ArrowUpDown className="w-4 h-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="font-medium text-emerald-500">
          ${row.getValue("price")}
        </span>
      ),
    },
    {
      accessorKey: "category",
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="font-semibold flex items-center gap-1"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Kategori <ArrowUpDown className="w-4 h-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const cat = row.getValue("category") as string
        const color = categoryColors[cat] || categoryColors.default
        return (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}
          >
            {cat}
          </span>
        )
      },
    },
    {
      accessorKey: "thumbnail",
      header: "Gambar",
      cell: ({ row }) => {
        const thumbnail = row.getValue("thumbnail") as string;
        const title = row.getValue("title") as string;
        return (
          <Dialog>
            <DialogTrigger asChild>
              <img
                src={thumbnail}
                alt={title}
                className="w-14 h-14 object-cover rounded-lg shadow-sm cursor-pointer hover:scale-105 transition-transform"
              />
            </DialogTrigger>
            <DialogContent className="p-0 max-w-3xl">
              <DialogClose className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-lg">
              </DialogClose>
              <img src={thumbnail} alt={title} className="w-full h-auto rounded" />
            </DialogContent>
          </Dialog>
        )
      },
    },
    {
      accessorKey: "action",
      header: "Aksi",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <EditProductDialog
            productId={row.original.id}
            onUpdated={(updatedRow) => {
              setData((prev) =>
                prev.map((item) =>
                  item.id === updatedRow.id ? updatedRow : item
                )
              )
            }}
          />
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                size="icon"
                className="w-8 h-8 flex items-center justify-center bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white"
              >
                <Trash className="w-4 h-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Apakah Anda yakin ingin menghapus produk ini?
                </AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Batal</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-red-600 hover:bg-red-700 text-white"
                  onClick={async () => {
                    try {
                      await axios.delete(
                        `https://dummyjson.com/products/${row.original.id}`
                      )
                      setData((prev) =>
                        prev.filter((item) => item.id !== row.original.id)
                      )
                      toast.success("Produk berhasil dihapus.")
                    } catch (err) {
                      console.error("Delete failed:", err)
                      toast.error("Gagal menghapus produk.")
                    }
                  }}
                >
                  Ya, Hapus
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      ),
    },
  ]

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })

  if (loading) return <p className="p-4">Memuat...</p>

  return (
    <Card className="p-6 rounded-2xl shadow-lg bg-white hover:shadow-xl transition-all">
      <CardContent>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-gray-800">
            Produk
          </h1>
          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <Input
              placeholder="Cari berdasarkan judul..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-sm"
            />
            {selectedRows.length > 0 ? (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white flex items-center gap-2">
                    <Trash className="w-4 h-4" />
                    Hapus Terpilih ({selectedRows.length})
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Apakah Anda yakin ingin menghapus produk terpilih?
                    </AlertDialogTitle>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Batal</AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-red-600 hover:bg-red-700 text-white"
                      onClick={handleDeleteSelected}
                    >
                      Ya, Hapus
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            ) : (
              <AddProductDialog
                onAdded={(product) => setData((prev) => [...prev, product])}
              />
            )}
          </div>
        </div>

        <div className="rounded-xl border overflow-hidden shadow-sm">
          <Table>
            <TableHeader className="bg-gray-50">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="text-gray-700 font-semibold"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="text-center py-8 text-gray-500"
                  >
                    Tidak ada hasil
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Halaman {table.getState().pagination.pageIndex + 1} dari{" "}
              {table.getPageCount()}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm">Baris per halaman:</span>
              <Select
                value={String(table.getState().pagination.pageSize)}
                onValueChange={(value) => table.setPageSize(Number(value))}
              >
                <SelectTrigger className="w-[80px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[5, 10, 20, 50].map((size) => (
                    <SelectItem key={size} value={String(size)}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Sebelumnya
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Berikutnya
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
