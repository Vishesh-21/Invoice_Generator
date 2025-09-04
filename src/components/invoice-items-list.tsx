import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { PlusCircle } from "lucide-react";
import { InvoiceItem } from "./invoice-item";

const items = [
  {
    id: "1",
    description: "Item 1",
    quantity: 1,
    rate: 100,
    amount: 100,
  },
  {
    id: "2",
    description: "Item 2",
    quantity: 1,
    rate: 100,
    amount: 100,
  },
];

export const InvoiceItemsLists = () => {
  return (
    <Card>
      <CardHeader className="flex justify-between item-center flex-row">
        <CardTitle>Invoice Items</CardTitle>
        <Button variant="outline" className="cursor-pointer" size="sm">
          <PlusCircle className="w-4 h-4 mr-2" /> Add Item
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item, index) => (
          <InvoiceItem
            key={item.id}
            item={item}
            index={index}
            canRemove={items.length > 1}
          />
        ))}
      </CardContent>
    </Card>
  );
};
