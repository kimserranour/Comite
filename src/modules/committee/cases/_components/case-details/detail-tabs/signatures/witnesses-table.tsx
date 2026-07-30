import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Witness } from "./_api/types";

interface WitnessesCardProps {
  /** List of witnesses to display */
  witnesses: Witness[];
  /** Whether the data is loading (available for future use) */
  isLoading?: boolean;
}

/**
 * Displays a table of witness participants for a committee case.
 * Witnesses receive evidence and conversation but do not participate in signing.
 */
export function WitnessesCard({ witnesses }: WitnessesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Testigos ({witnesses.length})
        </CardTitle>
        {/* Explains the role of witnesses in the signing flow */}
        <CardDescription>
          Reciben evidencia y conversación, pero no intervienen en la firma.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead>Tipo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Empty state when no witnesses have been registered */}
            {witnesses.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-muted-foreground py-6 text-center"
                >
                  Sin testigos registrados.
                </TableCell>
              </TableRow>
            ) : (
              witnesses.map((witness) => (
                <TableRow key={witness.committeeParticipantId}>
                  {/* Witness name and email */}
                  <TableCell>
                    <div className="flex min-w-0 flex-col">
                      <span className="font-medium">{witness.name}</span>
                      <span className="text-muted-foreground text-xs">
                        {witness.email}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="font-medium">
                    {witness.role.name}
                  </TableCell>

                  {/* Type badge: all witnesses use "outline" variant */}
                  <TableCell>
                    <Badge variant="outline">{witness.type.name}</Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
