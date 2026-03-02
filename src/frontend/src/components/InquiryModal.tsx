import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitInquiry } from "../hooks/useQueries";

interface InquiryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultServiceType?: string;
}

export function InquiryModal({
  open,
  onOpenChange,
  defaultServiceType,
}: InquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState(defaultServiceType || "");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { mutateAsync, isPending } = useSubmitInquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !serviceType) return;
    try {
      await mutateAsync({ name, email, phone, serviceType, message });
      setSubmitted(true);
      toast.success("Inquiry submitted! We'll contact you within 24 hours.");
      setTimeout(() => {
        onOpenChange(false);
        setSubmitted(false);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setServiceType("");
      }, 2000);
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  const handleOpenChange = (val: boolean) => {
    if (!val) {
      setSubmitted(false);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setServiceType(defaultServiceType || "");
    }
    onOpenChange(val);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-forest">
            Book / Inquire
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Fill in your details and we'll get back to you shortly.
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-8 text-center"
            >
              <CheckCircle2 className="w-16 h-16 text-forest" />
              <p className="font-display text-xl text-forest">Thank you!</p>
              <p className="text-muted-foreground">
                We'll reach out within 24 hours.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="inq-name">Full Name *</Label>
                  <Input
                    id="inq-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="inq-phone">Phone *</Label>
                  <Input
                    id="inq-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    type="tel"
                    required
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="inq-email">Email *</Label>
                <Input
                  id="inq-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="inq-service">Service *</Label>
                <Select
                  value={serviceType}
                  onValueChange={setServiceType}
                  required
                >
                  <SelectTrigger id="inq-service">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Car Rental">Car Rental</SelectItem>
                    <SelectItem value="Bike Rental">Bike Rental</SelectItem>
                    <SelectItem value="Package Holiday">
                      Package Holiday
                    </SelectItem>
                    <SelectItem value="Hotel Booking">Hotel Booking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="inq-message">Message</Label>
                <Textarea
                  id="inq-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your travel dates, group size, preferences..."
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-forest hover:bg-forest-light text-cream font-semibold"
                disabled={
                  isPending || !name || !email || !phone || !serviceType
                }
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Send Inquiry"
                )}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
