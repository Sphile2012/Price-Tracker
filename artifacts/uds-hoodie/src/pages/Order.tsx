import { Navbar } from "@/components/layout/Navbar";
import { z } from "zod";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const PRICE = 370;

const sizeGuide = [
  { size: "XS",  chest: "86–91",   length: "66" },
  { size: "S",   chest: "91–97",   length: "68" },
  { size: "M",   chest: "97–102",  length: "71" },
  { size: "L",   chest: "107–112", length: "74" },
  { size: "XL",  chest: "112–117", length: "76" },
  { size: "2XL", chest: "122–127", length: "79" },
  { size: "3XL", chest: "132–137", length: "81" },
];

const formSchema = z.object({
  fullName:      z.string().min(2, "Full name is required"),
  email:         z.string().email("Invalid email address"),
  phone:         z.string().min(10, "Phone number is required"),
  studentNumber: z.string().min(1, "Student number is required"),
  size:          z.string().min(1, "Size is required"),
  quantity:      z.number().min(1),
  pexieCode:     z.string().min(1, "Pexie code is required"),
  notes:         z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-black uppercase tracking-widest text-[#f5a623]">{children}</span>
      <div className="h-px flex-1 bg-gradient-to-r from-[#f5a623]/30 to-transparent" />
    </div>
  );
}

export default function Order() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", email: "", phone: "", studentNumber: "", size: "", quantity: 1, pexieCode: "", notes: "" },
  });

  const quantity = useWatch({ control: form.control, name: "quantity" });
  const size     = useWatch({ control: form.control, name: "size" });
  const total    = PRICE * (quantity || 1);

  const onSubmit = (data: FormValues) => {
    console.log("Order submitted:", data);
    alert("Order placed successfully!");
  };

  const inc = () => form.setValue("quantity", (form.getValues("quantity") || 1) + 1);
  const dec = () => { const c = form.getValues("quantity"); if (c > 1) form.setValue("quantity", c - 1); };

  const lbl = "text-[11px] font-black uppercase tracking-widest text-white/50";
  const inp = "border-white/10 bg-[#0a0a0a] text-white placeholder:text-white/20 focus-visible:ring-[#f5a623]/40 focus-visible:border-[#f5a623]/50 transition-colors";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#f5a623]/5 blur-[100px]" />
      </div>

      <main className="relative container mx-auto px-4 py-12 md:py-20">

        {/* Header */}
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold tracking-widest text-[#f5a623]/60">// ORDER</span>
          <h1 className="mt-3 text-5xl font-black tracking-tight md:text-6xl">
            Get Yours <span className="text-[#f5a623]">Now</span>
          </h1>
          <p className="mt-2 text-white/40 text-sm">Fill in your details below and we'll process your order.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">

          {/* ── Form ── */}
          <div className="relative rounded-2xl border border-white/10 bg-[#111] shadow-2xl">
            <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[#f5a623]/50 to-transparent" />
            <div className="p-6 sm:p-10">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                  {/* Personal */}
                  <div className="space-y-5">
                    <SectionHeading>Personal Details</SectionHeading>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Full Name *</FormLabel>
                          <FormControl><Input placeholder="John Doe" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Email *</FormLabel>
                          <FormControl><Input type="email" placeholder="john@unisa.ac.za" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Phone</FormLabel>
                          <FormControl><Input type="tel" placeholder="082 000 0000" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="studentNumber" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Student Number</FormLabel>
                          <FormControl><Input placeholder="12345678" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  {/* Size & Qty */}
                  <div className="space-y-5">
                    <SectionHeading>Size &amp; Quantity</SectionHeading>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormField control={form.control} name="size" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Size *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className={inp}><SelectValue placeholder="Select size" /></SelectTrigger>
                            </FormControl>
                            <SelectContent className="border-white/10 bg-[#1a1a1a] text-white">
                              {sizeGuide.map(({ size: s }) => (
                                <SelectItem key={s} value={s} className="focus:bg-[#f5a623]/10 focus:text-[#f5a623]">{s}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="quantity" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Quantity</FormLabel>
                          <FormControl>
                            <div className="flex h-10 w-full items-center justify-between rounded-md border border-white/10 bg-[#0a0a0a] px-1">
                              <button type="button" onClick={dec} className="h-8 w-8 rounded-md text-lg font-black text-[#f5a623] hover:bg-[#f5a623]/10 transition-colors">−</button>
                              <span className="min-w-[2ch] text-center text-sm font-black tabular-nums">{field.value}</span>
                              <button type="button" onClick={inc} className="h-8 w-8 rounded-md text-lg font-black text-[#f5a623] hover:bg-[#f5a623]/10 transition-colors">+</button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    {/* Size guide table */}
                    <div className="rounded-xl border border-white/5 bg-[#0d0d0d] overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#f5a623]/5 border-b border-white/5">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#f5a623]/80">Size Guide — measurements in cm</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="border-b border-white/5 text-white/30 uppercase text-[10px] tracking-wider">
                              <th className="px-4 py-2 text-left font-semibold">Size</th>
                              <th className="px-4 py-2 text-left font-semibold">Chest (cm)</th>
                              <th className="px-4 py-2 text-left font-semibold">Length (cm)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sizeGuide.map((row, i) => (
                              <tr key={row.size} className={`border-b border-white/5 transition-colors ${size === row.size ? "bg-[#f5a623]/10" : i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"}`}>
                                <td className={`px-4 py-2 font-black ${size === row.size ? "text-[#f5a623]" : "text-white/60"}`}>{row.size}</td>
                                <td className="px-4 py-2 text-white/50">{row.chest}</td>
                                <td className="px-4 py-2 text-white/50">{row.length}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="px-4 py-2 text-[10px] text-white/25">Relaxed/oversized fit — size down for a slimmer look.</div>
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="space-y-5">
                    <SectionHeading>Payment</SectionHeading>
                    <div className="rounded-xl border border-[#f5a623]/20 bg-[#f5a623]/5 p-4 text-sm text-white/60 leading-relaxed">
                      💳 Make your payment of <span className="font-black text-[#f5a623]">R{total.toLocaleString()}</span> via Pexie, then paste your confirmation code below.
                    </div>
                    <FormField control={form.control} name="pexieCode" render={({ field }) => (
                      <FormItem>
                        <FormLabel className={lbl}>Pexie Confirmation Code *</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. PX-2026-XXXXXXXX" className={`font-mono tracking-wider ${inp}`} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  {/* Notes */}
                  <div className="space-y-5">
                    <SectionHeading>Additional Notes</SectionHeading>
                    <FormField control={form.control} name="notes" render={({ field }) => (
                      <FormItem>
                        <FormLabel className={lbl}>Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Any special requests or comments..." className={`min-h-[90px] resize-none ${inp}`} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <Button type="submit" className="h-14 w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] text-base font-black text-black shadow-lg shadow-[#f5a623]/20 hover:opacity-90 hover:shadow-[#f5a623]/40 transition-all">
                    🛒 Place Order — R{total.toLocaleString()}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

          {/* ── Sticky sidebar ── */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">

            {/* Hoodie image */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
              <img src="/hoodie-real.jpeg" alt="UDS Hoodie" className="w-full object-contain" />
            </div>

            {/* Order summary */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5a623]/50 to-transparent" />
              <div className="p-5 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#f5a623]/70">Order Summary</span>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white/70">
                    <span>UDS Developer Hoodie 2026</span>
                    <span>R{PRICE}</span>
                  </div>
                  {size && (
                    <div className="flex justify-between text-white/50 text-xs">
                      <span>Size</span>
                      <span className="font-bold text-white">{size}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white/50 text-xs">
                    <span>Qty</span>
                    <span className="font-bold text-white">{quantity || 1}</span>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white/60">Total</span>
                  <span className="text-2xl font-black text-[#f5a623]">R{total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Info chips */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "🧵", text: "350gsm Fleece" },
                { icon: "🖤", text: "Jet Black" },
                { icon: "📦", text: "Limited Stock" },
                { icon: "🎓", text: "UNISA Official" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/4 px-3 py-2.5 text-xs font-semibold text-white/60">
                  <span>{icon}</span>{text}
                </div>
              ))}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
