import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

export const InvoiceBasicDetails = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoice Details</CardTitle>
        <CardDescription>Share your basic details</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-col-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="invoiceNumber">Invoice Number</Label>
          <Input type="text" id="invoiceNumber" placeholder="Invoice Number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="invoiceDate">Invoice Date</Label>
          <Input type="date" id="invoiceDate" placeholder="Invoice Date" />
        </div>
      </CardContent>
    </Card>
  );
};
