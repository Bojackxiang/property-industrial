"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import { Mail, MessageSquare, Phone, MapPin, Send } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call with 3 second delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Clear form after submission
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-[1320px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Get in Touch
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              Let's Discuss Your Property Goals
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
              Whether you're buying, selling, or investing, our team is here to
              provide expert guidance tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div className="order-2 lg:order-1">
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                  Send Us a Message
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24
                  hours.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  {/* Name Field */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Email Address
                      <span className="ml-1 text-destructive">*</span>
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+61 400 000 000"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Message
                      <span className="ml-1 text-destructive">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your property needs..."
                      value={formData.message}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                      className="min-h-32"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full md:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Spinner className="mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="order-1 lg:order-2">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                    Contact Information
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Reach out to us directly through any of the following
                    channels.
                  </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">
                  {/* Email */}
                  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Email</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Send us an email anytime
                      </p>
                      <a
                        href="mailto:info@propertyexperts.com.au"
                        className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        info@propertyexperts.com.au
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Phone</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Mon-Fri from 9am to 6pm
                      </p>
                      <a
                        href="tel:+61280000000"
                        className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        +61 2 8000 0000
                      </a>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <MessageSquare className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Quick Response
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        We typically respond within 2-4 hours during business
                        hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-[1320px] px-6 text-center">
          <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
            Ready to Start Your Property Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Book a free consultation with our property experts and discover how
            we can help you achieve your investment goals.
          </p>
          <Button size="lg" className="mt-8">
            Schedule a Call
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
