"use client";

import ContactCard from "./contact-card";
import { contacts } from "./contact-data";

export default function ContactInfo() {
  return (
    <div
      className="
        mt-20
        grid
        gap-8
        md:grid-cols-3
      "
    >
      {contacts.map((item) => (
        <ContactCard
          key={item.title}
          {...item}
        />
      ))}
    </div>
  );
}
