import { Globe } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { languages } from "@/data/mock";

/** UI-only language placeholder (English / Kannada / Hindi). */
export function LanguageSelect({ className = "" }: { className?: string }) {
  const [value, setValue] = useState("en");

  return (
    <Select value={value} onValueChange={setValue}>
      <SelectTrigger className={`w-[140px] ${className}`} aria-label="Select language">
        <Globe className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {languages.map((l) => (
          <SelectItem key={l.code} value={l.code}>
            {l.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
