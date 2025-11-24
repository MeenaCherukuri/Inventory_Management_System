import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalProducts = await prisma.product.count();
    const totalInvoices = await prisma.invoice.count();
    
    const revenueResult = await prisma.invoice.aggregate({
      _sum: {
        total: true,
      },
    });
    const totalRevenue = revenueResult._sum.total || 0;

    const recentInvoices = await prisma.invoice.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    res.status(200).json({
      totalProducts,
      totalInvoices,
      totalRevenue,
      recentInvoices,
    });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};
