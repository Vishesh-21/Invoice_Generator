import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";

export const InvoiceItem = ({ item, index, canRemove }) => {
  return (
    <div className="grid grid-cols-12 gap-4 p-4 border rounded-lg">
      <div className="col-span-5">
        <Label className="text-sm">Description</Label>
        <Input type="text" placeholder="Enter Description" className="mt-2" />
      </div>

      <div className="col-span-2">
        <Label className="text-sm">Quantity</Label>
        <Input
          type="number"
          placeholder="Enter Quantity"
          className="mt-2"
          min={1}
        />
      </div>

      <div className="col-span-2">
        <Label className="text-sm">Rate ($)</Label>
        <Input
          type="number"
          placeholder="Enter Rate"
          min={0}
          step={0.01}
          className="mt-2"
        />
      </div>

      <div className="col-span-2">
        <Label className="text-sm">Amount</Label>
        <div className="h-9 px-3 py-1 mt-2 bg-gray-50 border rounded-md flex items-center">
          $0.00
        </div>
      </div>

      <div className="col-span-1 flex items-end">
        <Button variant={"destructive"} size={"icon"} disabled={!canRemove}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
