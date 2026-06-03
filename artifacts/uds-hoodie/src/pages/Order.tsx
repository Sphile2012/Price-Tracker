import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  studentNumber: z.string().min(1, "Student number is required"),
  size: z.string().min(1, "Size is required"),
  quantity: z.number().min(1).max(10),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function Order() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      studentNumber: "",
      size: "",
      quantity: 1,
      notes: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Order submitted:", data);
    alert("Order placed successfully!");
  };

  const incrementQuantity = () => {
    const current = form.getValues("quantity");
    if (current < 10) form.setValue("quantity", current + 1);
  };

  const decrementQuantity = () => {
    const current = form.getValues("quantity");
    if (current > 1) form.setValue("quantity", current - 1);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="mb-12">
          <div className="font-mono text-sm font-medium tracking-widest text-white/40">
            // ORDER
          </div>
          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl">
            Get Yours <span className="text-[#f5a623]">Now</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="rounded-2xl border border-white/10 bg-[#111] p-6 sm:p-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="border-white/10 bg-black text-white" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Email *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" className="border-white/10 bg-black text-white" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Phone</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="082 000 0000" className="border-white/10 bg-black text-white" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="studentNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Student Number</FormLabel>
                        <FormControl>
                          <Input placeholder="12345678" className="border-white/10 bg-black text-white" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="size"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Size *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-white/10 bg-black text-white">
                              <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="border-white/10 bg-[#111] text-white">
                            {["XS", "S", "M", "L", "XL", "2XL", "3XL"].map((s) => (
                              <SelectItem key={s} value={s}>{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Quantity</FormLabel>
                        <FormControl>
                          <div className="flex h-10 w-full items-center justify-between rounded-md border border-white/10 bg-black px-3 py-2">
                            <button type="button" onClick={decrementQuantity} className="text-xl text-white/60 hover:text-white">-</button>
                            <span className="text-sm font-medium">{field.value}</span>
                            <button type="button" onClick={incrementQuantity} className="text-xl text-white/60 hover:text-white">+</button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Notes (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Any special requests..." className="min-h-[100px] border-white/10 bg-black text-white" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="h-14 w-full rounded-full bg-[#f5a623] text-lg font-bold text-black hover:bg-[#e0941a]">
                  🛒 Place Order — R370
                </Button>
              </form>
            </Form>
          </div>

          <div className="flex flex-col gap-6">
            <img
              src="/hoodie-front.png"
              alt="UDS Hoodie Front"
              className="w-full rounded-2xl border border-white/10 bg-[#111] object-cover"
            />
            <img
              src="/hoodie-back.png"
              alt="UDS Hoodie Back"
              className="w-full rounded-2xl border border-white/10 bg-[#111] object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
