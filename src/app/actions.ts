"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addCustomer(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = (formData.get("phone") as string) || null;

  if (!name || !email) return;

  await prisma.customer.create({
    data: { name, email, phone, status: "LEAD" },
  });

  revalidatePath("/");
}

export async function deleteCustomer(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.customer.delete({ where: { id } });
  revalidatePath("/");
}