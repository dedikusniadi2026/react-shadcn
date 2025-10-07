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

const userSchema = z.object({
  firstName: z.string().min(2, "FirstName must be at least 2 characters"),
  lastName: z.string().min(2, "LastName must be at least 2 characters"),
  email: z.string().email("Email is invalid"),
  phone: z.string().min(5, "Phone number is required"),
  image: z.string().url("Thumbnail must be a valid URL"),
})

type UserFormValues = z.infer<typeof userSchema>

interface EditUserDialogProps {
  userId: number
  onUpdated: (user: UserFormValues & { id: number }) => void
}

export function EditUserDialog({ userId, onUpdated }: EditUserDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      image: "",
    },
  })

  useEffect(() => {
    if (open) {
      setLoading(true)
      axios
        .get(`https://dummyjson.com/users/${userId}`)
        .then((res) => {
          const data = res.data
          form.reset({
            firstName: data.firstName, // ✅ sesuai response
            lastName: data.lastName,   // ✅ sesuai response
            email: data.email,
            phone: data.phone,
            image: data.image,
          })
        })
        .catch((err) => {
          console.error("Failed to load user:", err)
          toast.error("Failed to load user data.")
        })
        .finally(() => setLoading(false))
    }
  }, [form, open, userId])

  const onSubmit = async (values: UserFormValues) => {
    try {
      setLoading(true)
      const res = await axios.put(`https://dummyjson.com/users/${userId}`, values)
      if (res.data) {
        onUpdated(res.data)
        toast.success("User has been updated.")
        setOpen(false)
      }
    } catch (err) {
      console.error("Update user failed:", err)
      toast.error("Failed to update user.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="secondary"
          size="icon"
          className="size-8 bg-blue-500 hover:bg-blue-600 text-white"
        >
          <Edit2Icon />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Users</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="First Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Last Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="Phone" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://example.com/image.jpg"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  form.reset()
                  setOpen(false)
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
