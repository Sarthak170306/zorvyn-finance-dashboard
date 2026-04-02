import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "src/lib/data.json");

function readData() {
  const jsonData = fs.readFileSync(DATA_PATH, "utf8");
  return JSON.parse(jsonData);
}

function writeData(data: any) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  const data = readData();
  return NextResponse.json(data.transactions);
}

export async function POST(request: Request) {
  const body = await request.json();
  const data = readData();
  
  const newTransaction = {
    ...body,
    id: Date.now().toString(),
  };
  
  data.transactions.push(newTransaction);
  writeData(data);
  
  return NextResponse.json(newTransaction);
}

export async function PUT(request: Request) {
  const body = await request.json();
  const data = readData();
  
  const index = data.transactions.findIndex((tx: any) => tx.id === body.id);
  if (index !== -1) {
    data.transactions[index] = body;
    writeData(data);
    return NextResponse.json(body);
  }
  
  return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  
  const data = readData();
  data.transactions = data.transactions.filter((tx: any) => tx.id !== id);
  writeData(data);
  
  return NextResponse.json({ success: true });
}
