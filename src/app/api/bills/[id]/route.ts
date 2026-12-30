import { NextRequest, NextResponse } from "next/server";
import { requireUser, parseBody, jsonError, findOwnedBill } from "@/lib/auth-helpers";
import { BillSession, Student } from "@/lib/db/index";
import { billUpdateSchema } from "@/lib/validations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { user, response } = await requireUser();
  if (response) return response;
  const { id } = await params;

  const bill = await findOwnedBill(user.id, id, {
    include: [
      { model: Student, as: "student" },
      { model: BillSession, as: "sessions" },
    ],
    order: [[{ model: BillSession, as: "sessions" }, "scheduledDate", "ASC"], [{ model: BillSession, as: "sessions" }, "startTime", "ASC"]],
  });
  if (!bill) return jsonError(404, "Счёт не найден");
  return NextResponse.json(bill);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { user, response } = await requireUser();
  if (response) return response;
  const { id } = await params;

  const bill = await findOwnedBill(user.id, id);
  if (!bill) return jsonError(404, "Счёт не найден");
  if (bill.status === "paid") return jsonError(400, "Оплаченный счёт нельзя изменить");

  const { value, response: badBody } = await parseBody(req, billUpdateSchema);
  if (badBody) return badBody;

  await bill.update(value);
  return NextResponse.json(bill);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { user, response } = await requireUser();
  if (response) return response;
  const { id } = await params;

  const bill = await findOwnedBill(user.id, id);
  if (!bill) return jsonError(404, "Счёт не найден");

  await bill.update({ deletedAt: new Date() });
  return NextResponse.json({ ok: true });
}
