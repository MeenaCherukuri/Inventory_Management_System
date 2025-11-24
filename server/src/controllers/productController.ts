import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json(products);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, stock, sku, description } = req.body;
    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        sku,
        description,
      },
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(409).json({ message: (err as Error).message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, price, stock, sku, description } = req.body;
    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        sku,
        description,
      },
    });
    res.status(200).json(product);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id } });
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};
