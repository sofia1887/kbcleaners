"use client";

import { useState, useMemo, useTransition } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { pricing } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CalendarIcon, MinusCircle, PlusCircle, ShoppingCart, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { schedulePickupAction } from "@/app/actions";

const orderItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  quantity: z.number().min(0),
  price: z.number(),
});

const scheduleSchema = z.object({
  items: z.array(orderItemSchema).refine(items => items.some(item => item.quantity > 0), {
    message: "Please select at least one item.",
  }),
  fullName: z.string().min(2, { message: "Full name is required." }),
  address: z.string().min(5, { message: "Address is required." }),
  phone: z.string().min(10, { message: "A valid phone number is required." }),
  pickupDate: z.date({ required_error: "A pickup date is required." }),
  pickupTime: z.string({ required_error: "A pickup time is required." }),
});

type ScheduleFormValues = z.infer<typeof scheduleSchema>;

export function SchedulePickup() {
  const [step, setStep] = useState(1);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      items: pricing.map(p => ({ id: p.item, name: p.item, quantity: 0, price: p.price })),
      fullName: "",
      address: "",
      phone: "",
      pickupTime: "",
    },
  });

  const { fields, update } = useFieldArray({ control: form.control, name: "items" });
  const watchedItems = form.watch("items");

  const subtotal = useMemo(() => {
    return watchedItems.reduce((acc, item) => acc + item.quantity * item.price, 0);
  }, [watchedItems]);

  async function processFirstStep() {
    const isStepValid = await form.trigger("items");
    if (isStepValid) {
      setStep(2);
    }
  }

  function onSubmit(data: ScheduleFormValues) {
    startTransition(async () => {
      const result = await schedulePickupAction(data);
      if (result.success) {
        setStep(3);
      } else {
        toast({
          title: "Submission Failed",
          description: "There was an error scheduling your pickup. Please try again.",
          variant: "destructive",
        });
      }
    });
  }

  const finalOrder = form.getValues();

  if (step === 3) {
    return (
      <section id="schedule-confirmation" className="bg-background">
        <div className="container px-4 md:px-6">
          <Card className="max-w-2xl mx-auto animate-in fade-in-50 duration-500">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-headline">Thank You!</CardTitle>
              <CardDescription>Your pickup has been scheduled successfully.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-muted-foreground">A confirmation has been sent to your (imaginary) inbox. We'll see you on {format(finalOrder.pickupDate, "PPP")} in the {finalOrder.pickupTime.toLowerCase()}.</p>
              <Separator />
              <h3 className="font-semibold">Order Summary</h3>
              <ul className="space-y-2 text-sm">
                {finalOrder.items.filter(item => item.quantity > 0).map(item => (
                  <li key={item.id} className="flex justify-between">
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.quantity * item.price).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <Separator />
              <p className="flex justify-between font-bold">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </p>
              <Button onClick={() => { setStep(1); form.reset(); }} className="w-full">Schedule Another Pickup</Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="schedule" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">Schedule a Pickup</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Let's get your laundry day sorted in just a few steps.
            </p>
          </div>
        </div>
        <Card className="max-w-4xl mx-auto shadow-lg">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              {step === 1 && (
                <div className="grid md:grid-cols-3 gap-8 p-6 animate-in fade-in duration-300">
                  <div className="md:col-span-2">
                    <CardHeader className="p-0 pb-4">
                      <CardTitle>1. Select Your Items</CardTitle>
                      <CardDescription>Choose the items and quantities you'd like us to clean.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 space-y-4 max-h-[400px] overflow-y-auto pr-4">
                      {fields.map((field, index) => (
                        <div key={field.id} className="flex items-center justify-between p-3 rounded-lg border">
                          <div>
                            <p className="font-medium">{field.name}</p>
                            <p className="text-sm text-muted-foreground">${field.price.toFixed(2)} / item</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => update(index, { ...field, quantity: Math.max(0, field.quantity - 1) })}>
                              <MinusCircle className="h-5 w-5" />
                            </Button>
                            <span className="font-bold w-4 text-center">{field.quantity}</span>
                            <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => update(index, { ...field, quantity: field.quantity + 1 })}>
                              <PlusCircle className="h-5 w-5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-6 space-y-4 flex flex-col">
                    <h3 className="text-lg font-semibold flex items-center gap-2"><ShoppingCart className="h-5 w-5" /> Order Summary</h3>
                    <div className="flex-grow space-y-2 text-sm overflow-y-auto">
                      {watchedItems.filter(item => item.quantity > 0).length > 0 ? (
                        watchedItems.filter(item => item.quantity > 0).map(item => (
                          <div key={item.id} className="flex justify-between">
                            <span className="truncate pr-2">{item.name} x {item.quantity}</span>
                            <span className="font-medium">${(item.quantity * item.price).toFixed(2)}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-muted-foreground italsubtotalc">Your cart is empty.</p>
                      )}
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <FormMessage>{form.formState.errors.items?.message}</FormMessage>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="animate-in fade-in duration-300">
                  <CardHeader>
                    <CardTitle>2. Pickup Details</CardTitle>
                    <CardDescription>Please provide your contact and pickup information.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="(123) 456-7890" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                    <FormField control={form.control} name="address" render={({ field }) => (
                      <FormItem><FormLabel>Pickup Address</FormLabel><FormControl><Input placeholder="123 Main St, Anytown, USA" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField control={form.control} name="pickupDate" render={({ field }) => (
                        <FormItem className="flex flex-col"><FormLabel>Pickup Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                  {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))} initialFocus />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="pickupTime" render={({ field }) => (
                        <FormItem><FormLabel>Pickup Time</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a time slot" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Morning">Morning (9am - 12pm)</SelectItem>
                              <SelectItem value="Afternoon">Afternoon (1pm - 5pm)</SelectItem>
                              <SelectItem value="Evening">Evening (6pm - 9pm)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </CardContent>
                </div>
              )}
              
              <CardFooter className="flex justify-between">
                {step === 1 ? (
                  <div/>
                ) : (
                  <Button variant="outline" onClick={() => setStep(step - 1)}>
                    Back
                  </Button>
                )}
                {step === 1 ? (
                  <Button type="button" onClick={processFirstStep}>
                    Next: Enter Details
                  </Button>
                ) : (
                  <Button type="submit" disabled={isPending}>
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Confirm Pickup
                  </Button>
                )}
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
