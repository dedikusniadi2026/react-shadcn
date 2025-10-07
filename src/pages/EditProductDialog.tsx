"use client"

import { useState, useEffect } from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Edit2Icon } from "lucide-react"

const productSchema = z.object({
  title: z.string().min(10, "Judul harus minimal 10 karakter"),
  price: z.preprocess((val) => Number(val), z.number().min(1, "Harga harus lebih dari 0")),
  category: z.string().min(2, "Kategori wajib diisi"),
  thumbnail: z.string().url("Thumbnail harus berupa URL yang valid"),
})

type ProductFormValues = z.infer<typeof productSchema>

interface EditProductDialogProps {
  productId: number
  onUpdated: (product: ProductFormValues & { id: number }) => void
}

export default function EditProductDialog({ productId, onUpdated }: EditProductDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const form = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: "",
      price: 0,
      category: "",
      thumbnail: "",
    },
  })

  useEffect(() => {
    if (open) {
      setLoading(true)
      axios
        .get(`https://dummyjson.com/products/${productId}`)
        .then((res) => {
          const data = res.data
          form.reset({
            title: data.title,
            price: data.price,
            category: data.category,
            thumbnail: data.thumbnail,
          })
        })
        .catch((err) => {
          console.error("Gagal memuat produk:", err)
          toast.error("Gagal memuat data produk.")
        })
        .finally(() => setLoading(false))
    }
  }, [form, open, productId])

  const onSubmit = async (values: ProductFormValues) => {
    try {
      setLoading(true)
      const res = await axios.put(`https://dummyjson.com/products/${productId}`, values)
      if (res.data) {
        onUpdated(res.data)
        toast.success("Produk berhasil diperbarui.")
        setOpen(false)
      }
    } catch (err) {
      console.error("Update produk gagal:", err)
      toast.error("Gagal memperbarui produk.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" size="icon" className="size-8 bg-blue-500 hover:bg-blue-600 text-white">
          <Edit2Icon />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Produk</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Judul</FormLabel>
                  <FormControl>
                    <Input placeholder="Judul produk" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Harga</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="100"
                      value={field.value ?? ""}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kategori</FormLabel>
                  <FormControl>
                    <Input placeholder="Nama kategori" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="thumbnail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL Thumbnail</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/image.jpg" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Batal
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Menyimpan..." : "Simpan"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
