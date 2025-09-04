import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

export const InvoiceContactDetails = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Form & To</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-col-1 md:grid-cols-2 gap-4">
        {/* by from  */}
        <div className="space-y-4">
          <h1 className="font-medium">Form (Your Details)</h1>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input type="text" id="name" placeholder="Enter Your Name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input type="email" id="email" placeholder="your@email.com" />
          </div>
        </div>

        {/* by to  */}
        <div className="space-y-4">
          <h1 className="font-medium">To (Client Details)</h1>
          <div className="space-y-2">
            <Label htmlFor="clientName">Name</Label>
            <Input
              type="text"
              id="clientName"
              placeholder="Enter Client Name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="clientEmail">Email</Label>
            <Input
              type="email"
              id="clientEmail"
              placeholder="client@email.com"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
