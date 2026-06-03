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

  const labelClass = "text-xs font-bold uppercase tracking-widest text-[#888]";
  const inputClass = "border-[#c9921a]/30 bg-white text-[#1a1a1a] focus:border-[#c9921a] focus:ring-[#c9921a]/20";

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a]">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="mb-12">
          <div className="font-mono text-sm font-semibold tracking-widest text-[#c9921a]">
            // ORDER
          </div>
          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl">
            Get Yours <span className="text-[#c9921a]">Now</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="rounded-2xl border-2 border-[#c9921a]/25 bg-[#fdf6e3] p-6 sm:p-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelClass}>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className={inputClass} {...field} />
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
                        <FormLabel className={labelClass}>Email *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@unisa.ac.za" className={inputClass} {...field} />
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
                        <FormLabel className={labelClass}>Phone</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="082 000 0000" className={inputClass} {...field} />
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
                        <FormLabel className={labelClass}>Student Number</FormLabel>
                        <FormControl>
                          <Input placeholder="12345678" className={inputClass} {...field} />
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
                        <FormLabel className={labelClass}>Size *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className={inputClass}>
                              <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="border-[#c9921a]/20 bg-white text-[#1a1a1a]">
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
                        <FormLabel className={labelClass}>Quantity</FormLabel>
                        <FormControl>
                          <div className="flex h-10 w-full items-center justify-between rounded-md border border-[#c9921a]/30 bg-white px-3 py-2">
                            <button type="button" onClick={decrementQuantity} className="text-xl font-bold text-[#c9921a] hover:text-[#b8860b]">-</button>
                            <span className="text-sm font-bold text-[#1a1a1a]">{field.value}</span>
                            <button type="button" onClick={incrementQuantity} className="text-xl font-bold text-[#c9921a] hover:text-[#b8860b]">+</button>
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
                      <FormLabel className={labelClass}>Notes (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Any special requests..." className={`min-h-[100px] ${inputClass}`} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="h-14 w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] text-lg font-bold text-white shadow-lg hover:opacity-90">
                  🛒 Place Order — R370
                </Button>
              </form>
            </Form>
          </div>

          <div className="flex flex-col gap-6">
            <img
              src="/hoodie-real.jpeg"
              alt="UDS Hoodie"
              className="w-full rounded-2xl border border-[#c9921a]/20 object-contain shadow-lg"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
