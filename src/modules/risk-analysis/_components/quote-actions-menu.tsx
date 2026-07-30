"use client";

import { EyeIcon, FileTextIcon, MoreVerticalIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface QuoteActionsMenuProps {
  quoteLabel: string;
  onOpenPdf: () => void;
  onOpenDetails: () => void;
}

export function QuoteActionsMenu({
  quoteLabel,
  onOpenPdf,
  onOpenDetails,
}: QuoteActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Acciones de cotización ${quoteLabel}`}
          className="text-muted-foreground hover:bg-sky-50 hover:text-sky-600"
        >
          <MoreVerticalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onClick={onOpenPdf}>
          <EyeIcon className="h-4 w-4" />
          Ver PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onOpenDetails}>
          <FileTextIcon className="h-4 w-4" />
          Ver detalles
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
