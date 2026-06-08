import { Navbar } from "@/components/layout/Navbar";
import { z } from "zod";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useNavigate, Link } from "react-router-dom";

const MEMBER_PRICE = 330;
const NON_MEMBER_PRICE = 360;
const XL_SURCHARGE = 20;
const XL_SIZES = ["XL", "2XL", "3XL"];

const sizeGuide = [
  { size: "XS",  chest: "86–91",   length: "66", surcharge: false },
  { size: "S",   chest: "91–97",   length: "68", surcharge: false },
  { size: "M",   chest: "97–102",  length: "71", surcharge: false },
  { size: "L",   chest: "107–112", length: "74", surcharge: false },
  { size: "XL",  chest: "112–117", length: "76", surcharge: true  },
  { size: "2XL", chest: "122–127", length: "79", surcharge: true  },
  { size: "3XL", chest: "132–137", length: "81", surcharge: true  },
];

const formSchema = z.object({
  isMember:     z.enum(["yes", "no"]),
  firstName:    z.string().min(1, "Required"),
  surname:      z.string().min(1, "Required"),
  phone:        z.string().min(10, "Enter a valid phone number"),
  email:        z.string().email("Invalid email"),
  size:         z.string().min(1, "Please select a size"),
  quantity:     z.number().min(1),
  paxiCode:     z.string().min(1, "PAXI point code is required"),
  notes:        z.string().optional(),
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

export default function SwagOrder() {
  const navigate = useNavigate();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { isMember: "no", firstName: "", surname: "", phone: "", email: "", size: "", quantity: 1, paxiCode: "", notes: "" },
  });

  const isMember = useWatch({ control: form.control, name: "isMember" });
  const size     = useWatch({ control: form.control, name: "size" });
  const quantity = useWatch({ control: form.control, name: "quantity" });

  const basePrice  = isMember === "yes" ? MEMBER_PRICE : NON_MEMBER_PRICE;
  const surchargePer = XL_SIZES.includes(size) ? XL_SURCHARGE : 0;
  const unitPrice  = basePrice + surchargePer;
  const total      = unitPrice * (quantity || 1);

  const inc = () => form.setValue("quantity", (form.getValues("quantity") || 1) + 1);
  const dec = () => { const c = form.getValues("quantity"); if (c > 1) form.setValue("quantity", c - 1); };

  const onSubmit = (data: FormValues) => {
    const orderData = { ...data, unitPrice, total, basePrice, surchargePer };
    localStorage.setItem("uds_order", JSON.stringify(orderData));
    navigate("/swag/delivery");
  };

  const inp = "border-white/10 bg-[#0a0a0a] text-white placeholder:text-white/20 focus-visible:ring-[#f5a623]/40 focus-visible:border-[#f5a623]/50 transition-colors";
  const lbl = "text-[11px] font-black uppercase tracking-widest text-white/50";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#f5a623]/5 blur-[100px]" />
      </div>

      <main className="relative container mx-auto px-4 py-12 md:py-20">

        {/* Progress */}
        <div className="mb-10 flex items-center gap-2 text-xs font-semibold">
          <Link to="/swag" className="text-white/40 hover:text-white/60 transition-colors">Swag</Link>
          <span className="text-white/20">→</span>
          <span className="text-[#f5a623]">Details</span>
          <span className="text-white/20">→</span>
          <span className="text-white/30">Delivery</span>
          <span className="text-white/20">→</span>
          <span className="text-white/30">Confirm</span>
        </div>

        <div className="mb-10">
          <span className="font-mono text-xs font-semibold tracking-widest text-[#f5a623]/60">// STEP 1 OF 3</span>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Your <span className="text-[#f5a623]">Details</span>
          </h1>
          <p className="mt-2 text-white/40 text-sm">Fill in your info and select a size, then continue to delivery.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">

          {/* Form */}
          <div className="relative rounded-2xl border border-white/10 bg-[#111] shadow-2xl">
            <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[#f5a623]/50 to-transparent" />
            <div className="p-6 sm:p-10">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                  {/* Membership status */}
                  <div className="space-y-4">
                    <SectionHeading>Membership Status</SectionHeading>
                    <div className="rounded-xl border border-[#f5a623]/20 bg-[#f5a623]/5 p-4">
                      <p className="text-sm text-white/60 mb-3">
                        UDS members get a discounted price. Not a member yet?{" "}
                        <Link to="/join" className="text-[#f5a623] underline underline-offset-2">Apply here</Link>.
                      </p>
                      <FormField control={form.control} name="isMember" render={({ field }) => (
                        <div className="flex gap-3">
                          {[
                            { value: "yes", label: `Member — R${MEMBER_PRICE}` },
                            { value: "no",  label: `Non-member — R${NON_MEMBER_PRICE}` },
                          ].map(({ value, label }) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => field.onChange(value)}
                              className={`flex-1 rounded-xl border py-3 px-4 text-sm font-bold transition-all ${
                                field.value === value
                                  ? "border-[#f5a623] bg-[#f5a623]/15 text-[#f5a623]"
                                  : "border-white/10 bg-white/5 text-white/50 hover:border-white/20"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      )} />
                    </div>
                  </div>

                  {/* Personal details */}
                  <div className="space-y-5">
                    <SectionHeading>Personal Details</SectionHeading>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormField control={form.control} name="firstName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>First Name *</FormLabel>
                          <FormControl><Input placeholder="Thabo" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="surname" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Surname *</FormLabel>
                          <FormControl><Input placeholder="Mokoena" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Phone *</FormLabel>
                          <FormControl><Input type="tel" placeholder="082 000 0000" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel className={lbl}>Email *</FormLabel>
                          <FormControl><Input type="email" placeholder="you@unisa.ac.za" className={inp} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  {/* Size & Quantity */}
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
                              {sizeGuide.map(({ size: s, surcharge }) => (
                                <SelectItem key={s} value={s} className="focus:bg-[#f5a623]/10 focus:text-[#f5a623]">
                                  {s}{surcharge ? ` (+R${XL_SURCHARGE})` : ""}
                                </SelectItem>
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

                    {/* Size guide */}
                    <div className="rounded-xl border border-white/5 bg-[#0d0d0d] overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#f5a623]/5 border-b border-white/5">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#f5a623]/80">Size Guide (cm) · Relaxed/oversized fit</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="border-b border-white/5 text-white/30 uppercase text-[10px] tracking-wider">
                              <th className="px-4 py-2 text-left font-semibold">Size</th>
                              <th className="px-4 py-2 text-left font-semibold">Chest</th>
                              <th className="px-4 py-2 text-left font-semibold">Length</th>
                              <th className="px-4 py-2 text-left font-semibold">Surcharge</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sizeGuide.map((row, i) => (
                              <tr key={row.size} className={`border-b border-white/5 transition-colors ${size === row.size ? "bg-[#f5a623]/10" : i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"}`}>
                                <td className={`px-4 py-2 font-black ${size === row.size ? "text-[#f5a623]" : "text-white/60"}`}>{row.size}</td>
                                <td className="px-4 py-2 text-white/50">{row.chest}</td>
                                <td className="px-4 py-2 text-white/50">{row.length}</td>
                                <td className="px-4 py-2 text-white/40">{row.surcharge ? `+R${XL_SURCHARGE}` : "—"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* PAXI */}
                  <div className="space-y-4">
                    <SectionHeading>PAXI Point</SectionHeading>
                    <div className="rounded-xl border border-white/10 bg-[#0d0d0d] p-4 text-sm text-white/50 leading-relaxed">
                      📦 We use <span className="text-white font-semibold">PAXI</span> for delivery. Find your nearest PAXI point at{" "}
                      <a href="https://paxi.co.za" target="_blank" rel="noopener noreferrer" className="text-[#f5a623] underline underline-offset-2">paxi.co.za</a>{" "}
                      and enter the point code below. Delivery cost is calculated in the next step.
                    </div>
                    <FormField control={form.control} name="paxiCode" render={({ field }) => (
                      <FormItem>
                        <FormLabel className={lbl}>PAXI Point Code *</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. PEP-JHB-0042" className={`font-mono tracking-wider ${inp}`} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  {/* Notes */}
                  <FormField control={form.control} name="notes" render={({ field }) => (
                    <FormItem>
                      <FormLabel className={lbl}>Notes (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Any special requests..." className={inp} {...field} />
                      </FormControl>
                    </FormItem>
                  )} />

                  <Button type="submit" className="h-14 w-full rounded-full bg-gradient-to-r from-[#b8860b] via-[#f5a623] to-[#ffd700] text-base font-black text-black shadow-lg shadow-[#f5a623]/20 hover:opacity-90 transition-all">
                    Continue to Delivery →
                  </Button>
                </form>
              </Form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <img src="/hoodie-real.jpeg" alt="UDS Hoodie" className="w-full object-contain" />
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5a623]/50 to-transparent" />
              <div className="p-5 space-y-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#f5a623]/70">Order Summary</span>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white/70">
                    <span>UDS Developer Hoodie</span>
                    <span>R{basePrice}</span>
                  </div>
                  {isMember === "yes" && (
                    <div className="flex justify-between text-white/40 text-xs">
                      <span>Member discount</span>
                      <span className="text-green-400">−R{NON_MEMBER_PRICE - MEMBER_PRICE}</span>
                    </div>
                  )}
                  {surchargePer > 0 && (
                    <div className="flex justify-between text-white/40 text-xs">
                      <span>XL size surcharge</span>
                      <span>+R{surchargePer}</span>
                    </div>
                  )}
                  {size && <div className="flex justify-between text-white/40 text-xs"><span>Size</span><span className="text-white font-bold">{size}</span></div>}
                  <div className="flex justify-between text-white/40 text-xs"><span>Qty</span><span className="text-white font-bold">{quantity || 1}</span></div>
                  <div className="flex justify-between text-white/40 text-xs"><span>Delivery</span><span className="text-white/30 italic">calculated next</span></div>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white/60">Subtotal</span>
                  <span className="text-2xl font-black text-[#f5a623]">R{total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "🧵", text: "350gsm Fleece" },
                { icon: "🖤", text: "Jet Black" },
                { icon: "📦", text: "PAXI Delivery" },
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
