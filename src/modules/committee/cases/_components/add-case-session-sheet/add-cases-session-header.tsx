// Sheet header component for the "Add Cases to Session" sheet
// Displays the title and description with the selected case count
import {
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface CaseAddSessionHeaderProps {
  /** Number of cases selected to be added to a session */
  count: number;
}

export function CaseAddSessionHeader({ count }: CaseAddSessionHeaderProps) {
  return (
    <SheetHeader className="shrink-0 border-b px-6 pt-6 pb-4">
      {/* Wrapper to add right padding and prevent overlap with sheet close button */}
      <div className="flex items-start justify-between gap-3 pr-6">
        <div className="flex flex-col gap-1">
          <SheetTitle className="text-foreground text-lg font-bold">
            Agregar casos a sesión
          </SheetTitle>
          <SheetDescription className="text-muted-foreground text-sm">
            Selecciona una sesión para agregar {count} casos seleccionados.
          </SheetDescription>
        </div>
      </div>
    </SheetHeader>
  );
}
