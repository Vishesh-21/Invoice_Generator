import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

export const InvoiceTaxAndTotals = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tax & Totals</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-col-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="taxRate">Tax Rate (%)</Label>
          <Input type="number" id="taxRate" min={0} max={100} step={0.01} />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>$100</span>
          </div>

          <div className="flex justify-between">
            <span>Tax (10%)</span>
            <span>$10</span>
          </div>

          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total : </span>
            <span>$110</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
