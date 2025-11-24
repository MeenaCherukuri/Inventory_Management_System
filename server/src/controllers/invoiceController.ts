import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export const getInvoices = async (req: Request, res: Response) => {
  try {
    const invoices = await prisma.invoice.findMany({
      include: { items: { include: { product: true } } },
    });
    res.status(200).json(invoices);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const createInvoice = async (req: Request, res: Response) => {
  try {
    const { items } = req.body; // items: [{ productId, quantity, price }]
    
    // Calculate total
    let total = 0;
    for (const item of items) {
      total += item.price * item.quantity;
    }

    // Transaction: Create invoice, create invoice items, update product stock
    const result = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const invoice = await tx.invoice.create({
        data: {
          total,
          items: {
            create: items.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
        include: { items: true },
      });

      // Update stock
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return invoice;
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(409).json({ message: (err as Error).message });
  }
};
