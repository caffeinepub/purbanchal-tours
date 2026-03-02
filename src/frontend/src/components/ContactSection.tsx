import { Button } from "@/components/ui/button";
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
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitInquiry } from "../hooks/useQueries";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 70026 04265",
    sub: "",
    href: "tel:+917002604265",
  },
  {
    icon: Mail,
    label: "Email",
    value: "purbanchaltours@gmail.com",
    sub: "",
    href: "mailto:purbanchaltours@gmail.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "14 GS Road, Bhangagarh",
    sub: "Guwahati, Assam 781005",
    href: null,
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon – Sat: 9am – 7pm",
    sub: "Sunday: 10am – 4pm",
    href: null,
  },
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [message, setMessage] = useState("");

  const { mutateAsync, isPending } = useSubmitInquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !serviceType) return;
    try {
      await mutateAsync({ name, email, phone, serviceType, message });
      toast.success("Inquiry sent! We'll reach out within 24 hours.");
      setName("");
      setEmail("");
      setPhone("");
      setServiceType("");
      setMessage("");
    } catch {
      toast.error("Something went wrong. Please try again or call us.");
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-dark text-sm font-semibold tracking-widest uppercase mb-3 block">
            Let's Plan Your Trip
          </span>
          <h2 className="section-heading text-4xl md:text-5xl text-forest mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tell us your travel dreams — we'll turn them into a seamless
            reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Left: Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactDetails.map((detail) => (
              <div
                key={detail.label}
                className="flex gap-4 p-5 bg-card rounded-2xl border border-border"
              >
                <div className="w-10 h-10 bg-forest/10 rounded-xl flex items-center justify-center shrink-0">
                  <detail.icon className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-0.5">
                    {detail.label}
                  </div>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="text-forest font-semibold hover:text-gold-dark transition-colors"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <div className="text-forest font-semibold">
                      {detail.value}
                    </div>
                  )}
                  <div className="text-muted-foreground text-sm">
                    {detail.sub}
                  </div>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden border border-border"
              style={{ height: "200px" }}
            >
              <iframe
                title="Purbanchal Tours Location"
                src="https://maps.google.com/maps?q=Guwahati,Assam&output=embed&z=13"
                className="w-full h-full"
                loading="lazy"
                style={{ border: 0 }}
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl border border-border p-8 shadow-card space-y-5"
            >
              <h3 className="font-display text-2xl font-bold text-forest">
                Send Us an Inquiry
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Full Name *</Label>
                  <Input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-phone">Phone / WhatsApp *</Label>
                  <Input
                    id="contact-phone"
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
                <Label htmlFor="contact-email">Email Address *</Label>
                <Input
                  id="contact-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-service">Interested In *</Label>
                <Select
                  value={serviceType}
                  onValueChange={setServiceType}
                  required
                >
                  <SelectTrigger id="contact-service">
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
                <Label htmlFor="contact-message">Tell Us More</Label>
                <Textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Preferred travel dates, number of travellers, specific destinations, special requests..."
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-forest hover:bg-forest-light text-cream font-bold py-6 text-base"
                disabled={
                  isPending || !name || !email || !phone || !serviceType
                }
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Inquiry
                  </>
                )}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                We typically respond within 2-4 hours during business hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
