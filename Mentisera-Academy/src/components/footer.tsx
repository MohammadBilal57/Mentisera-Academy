
"use client";

import { Logo } from "@/components/logo";
import Link from "next/link";
import { useState, useEffect } from 'react';
import { Separator } from "./ui/separator";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2025);

  useEffect(() => {
    // This will only run on the client, preventing a hydration mismatch.
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full bg-card border-t" suppressHydrationWarning>
      <div className="container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          <div>
            <h3 className="font-semibold font-headline mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="About">About</Link></li>
              <li><Link href="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Courses">Courses</Link></li>
              <li><Link href="/fpsc-lecturer-prep" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="FPSC Preparation">FPSC Prep</Link></li>
              <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Resources">Resources</Link></li>
              <li><Link href="/#partners" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Partners">Partners</Link></li>
              <li><Link href="/#testimonials" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Testimonials">Testimonials</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline mb-4">Engage</h3>
            <ul className="space-y-2">
              <li><Link href="/request-course" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Suggest a Course">Suggest a Course</Link></li>
              <li><Link href="/request-training" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Request Training">Request Training</Link></li>
              <li><Link href="/foundation" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Foundation">Foundation</Link></li>
              <li><Link href="/faq" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="FAQ">FAQ</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/company" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Company Profile">Company Profile</Link></li>
              <li><Link href="/accreditation" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Accreditation">Accreditation</Link></li>
              <li><Link href="/policies" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Teaching License Policies">License Policies</Link></li>
              <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Privacy Policy">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Terms of Service">Terms of Service</Link></li>
              <li><Link href="/copyright" className="text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="Copyright">Copyright</Link></li>
            </ul>
          </div>
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-semibold font-headline mb-4">Contact Info</h3>
            <address className="not-italic space-y-3">
              <p className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">Ghauri Town 5-B, Street 11, Islamabad, Pakistan</span>
              </p>
              <p>
                <a href="mailto:hello@mentisa.pk" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-5 w-5 mr-3 text-primary" />
                  hello@mentisa.pk
                </a>
              </p>
              <p>
                <a href="https://wa.me/923348880859" target="_blank" rel="noreferrer" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="h-5 w-5 mr-3 text-primary" />
                  +92 334 8880859
                </a>
              </p>
            </address>
          </div>
        </div>

        <Separator />

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <Logo className="h-6 w-6 text-primary" />
            <div className="flex flex-col text-center md:text-left">
              <span className="font-bold text-lg font-headline">MENTISA Academy</span>
              <p className="text-sm text-muted-foreground">
                Copyright © {currentYear} MENTISA. All Rights Reserved.
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Powered by <a href="https://mentisera.pk" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">MENTISERA.PK</a>
            </p>
            <div className="hidden md:block">
              <Separator orientation="vertical" className="h-6" />
            </div>
            <div className="flex space-x-4">
              <Link href="https://www.facebook.com/mentisapk" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="https://www.twitter.com/mentisa" target="_blank" rel="noreferrer" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="https://www.linkedin.com/company/mentisapk" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link href="https://www.instagram.com/mentisapk" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
