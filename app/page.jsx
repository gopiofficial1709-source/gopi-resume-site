import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Download, Linkedin, Github } from "lucide-react";
import Image from "next/image";

export default function GopiResumeSite() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700 text-white p-6 md:p-12 font-sans">
      <header className="text-center mb-16">
        <Image 
          src="/gopi-profile.jpg" 
          alt="Gopi Nagarajoo" 
          width={160} 
          height={160} 
          className="mx-auto rounded-full border-4 border-yellow-400 shadow-lg" 
        />
        <h1 className="text-5xl font-extrabold mt-6 mb-2 tracking-wide drop-shadow-lg">Gopi A/L Nagarajoo</h1>
        <p className="text-xl text-indigo-100">Retail & Food Service Professional | Law Enforcement Student</p>
        <div className="flex justify-center mt-4 gap-6">
          <a href="mailto:gopidoryy1703@gmail.com" className="hover:text-yellow-300"><Mail size={24} /></a>
          <a href="https://instagram.com/_im_gopi_official" target="_blank" className="hover:text-yellow-300"><Linkedin size={24} /></a>
          <a href="https://github.com/yourusername" target="_blank" className="hover:text-yellow-300"><Github size={24} /></a>
        </div>
      </header>

      <section className="grid md:grid-cols-2 gap-8 mb-16">
        <Card className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-3xl font-semibold mb-4 text-yellow-300">Profile</h2>
            <p className="text-indigo-100">
              Dynamic and customer-focused professional with over 7 years of experience in retail and 5 months in the food service industry. Skilled in sales, inventory management, POS operation, and delivering exceptional customer service. Proven ability to thrive in fast-paced environments and ensure high standards of quality, hygiene, and compliance. Currently pursuing a Bachelor of Arts in Law Enforcement (Investigation) at Saito University College.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-3xl font-semibold mb-4 text-yellow-300">Skills</h2>
            <ul className="list-disc ml-5 space-y-2 text-indigo-100">
              <li>Customer Service & Interpersonal Skills</li>
              <li>Team Leadership & Strategic Planning</li>
              <li>Inventory Management & POS Systems</li>
              <li>Communication & Marketing Execution</li>
              <li>Microsoft Word, Excel, PowerPoint</li>
              <li>Adobe Photoshop & Basic Video Editing</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="mb-16">
        <Card className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-3xl font-semibold mb-4 text-yellow-300">Experience</h2>
            <ul className="space-y-2 text-indigo-100">
              <li><strong>2024–2025:</strong> Communication Unit & Marketing Executive at Saito University College</li>
              <li><strong>2024:</strong> Cashier at Econsave Cash & Carry</li>
              <li><strong>2023–2024:</strong> Cashier at Isetan KLCC</li>
              <li><strong>2023:</strong> Kitchen & Counter Crew at McDonald's Kota Tinggi</li>
              <li><strong>2020–2021:</strong> Store Associate at Eco Shop Sdn. Bhd</li>
              <li><strong>2016–2023:</strong> Sales Executive at Kasut U Sdn. Bhd</li>
              <li><strong>2024–2025:</strong> Cashier & Store Crew at 7-Eleven Malaysia</li>
            </ul>
            <a href="/resume.pdf" download>
              <Button className="mt-6 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold">
                <Download className="mr-2" /> Download Resume
              </Button>
            </a>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-3xl font-semibold mb-4 text-yellow-300">Contact</h2>
            <div className="space-y-3 text-indigo-100">
              <p><strong>Phone:</strong> 014-8891073 / 011-70170301</p>
              <p><strong>Email:</strong> gopidoryy1703@gmail.com</p>
              <p><strong>Instagram:</strong> @_im_gopi_official</p>
              <p className="text-sm italic text-indigo-300">*Contact form has been disabled for now. Reach me via the info above.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="text-center mt-16 text-sm text-indigo-200">
        &copy; 2025 Gopi A/L Nagarajoo. All rights reserved.
      </footer>
    </main>
  );
}
