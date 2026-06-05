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
  quantity: z.number().min(1),
  pexieCode: z.string().min(1, "Pexie code is required"),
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
      pexieCode: "",
      notes: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Order submitted:", data);
    alert("Order placed successfully!");
  };

  const incrementQuantity = () => {
    const current = form.getValues("quantity");
    form.setValue("quantity", current + 1);
  };

  const decrementQuantity = () => {
    const current = form.getValues("quantity");
    if (current > 1) form.setValue("quantity", current - 1);
  };

  const labelClass = "text-xs font-bold uppercase tracking-widest text-white/60";
  const inputClass = "border-white/10 bg-black text-white placeholder:text-white/30 focus:border-[#f5a623]/50";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="mb-12">
          <div className="font-mono text-sm font-semibold tracking-widest text-[#f5a623]/70">
            // ORDER
          </div>
          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl">
            Get Yours <span className="text-[#f5a623]">Now</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="rounded-2xl border border-[#f5a623]/20 bg-[#111] p-6 sm:p-10">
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
                        <FormLabel className={labelClass}>Quantity</FormLabel>
                        <FormControl>
                          <div className="flex h-10 w-full items-center justify-between rounded-md border border-white/10 bg-black px-3 py-2">
                            <button type="button" onClick={decrementQuantity} className="text-xl font-bold text-[#f5a623] hover:text-[#ffd700]">-</button>
                            <span className="text-sm font-bold text-white">{field.value}</span>
                            <button type="button" onClick={incrementQuantity} className="text-xl font-bold text-[#f5a623] hover:text-[#ffd700]">+</button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Size guide */}
                <div className="rounded-xl border border-[#f5a623]/20 bg-black/40 p-4">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#f5a623]/70 mb-3">Size Guide (cm)</div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="text-white/40 uppercase tracking-wider">
                          <th className="pb-2 text-left font-semibold">Size</th>
                          <th className="pb-2 text-left font-semibold">Chest</th>
                          <th className="pb-2 text-left font-semibold">Length</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {[
                          { size: "XS", chest: "86–91", length: "66" },
                          { size: "S",  chest: "91–97", length: "68" },
                          { size: "M",  chest: "97–102", length: "71" },
                          { size: "L",  chest: "107–112", length: "74" },
                          { size: "XL", chest: "112–117", length: "76" },
                          { size: "2XL", chest: "122–127", length: "79" },
                          { size: "3XL", chest: "132–137", length: "81" },
                        ].map((row) => (
                          <tr key={row.size}>
                            <td className="py-1.5 font-bold text-[#f5a623]">{row.size}</td>
                            <td className="py-1.5 text-white/70">{row.chest}</td>
                            <td className="py-1.5 text-white/70">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-2 text-white/30 text-xs">Relaxed/oversized fit — size down for a slimmer look.</p>
                </div>

                <FormField
                  control={form.control}
                  name="pexieCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>Pexie Code *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your Pexie payment code" className={inputClass} {...field} />
                      </FormControl>
                      <p className="text-xs text-white/40">You will receive a Pexie code after payment — enter it here to confirm your order.</p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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

                <Button type="submit" className="h-14 w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] text-lg font-bold text-black hover:opacity-90">
                  🛒 Place Order — R370
                </Button>
              </form>
            </Form>
          </div>

          <div className="flex flex-col gap-6">
            <img
              src="/hoodie-real.jpeg"
              alt="UDS Hoodie"
              className="w-full rounded-2xl border border-white/10 object-contain"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
