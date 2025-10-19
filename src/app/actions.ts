'use server';

import * as z from 'zod';

// Helper function to simulate network delay
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const orderItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  quantity: z.number().min(0),
  price: z.number(),
});

const scheduleSchema = z.object({
  items: z.array(orderItemSchema),
  fullName: z.string(),
  address: z.string(),
  phone: z.string(),
  pickupDate: z.date(),
  pickupTime: z.string(),
});

type ScheduleFormValues = z.infer<typeof scheduleSchema>;

export async function schedulePickupAction(data: ScheduleFormValues) {
  try {
    // 1. Validate the data on the server
    const parsedData = scheduleSchema.parse(data);
    
    // 2. Simulate saving to a database or calling an API
    console.log('Processing order on the server:', parsedData);
    await sleep(1500); // Simulate network latency

    // 3. Return a success response
    return { success: true, message: 'Pickup scheduled successfully!' };

  } catch (error) {
    console.error('Error processing pickup:', error);
    
    // 4. Return an error response
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Validation failed.', errors: error.errors };
    }
    return { success: false, message: 'An unexpected error occurred.' };
  }
}
