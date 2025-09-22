import React from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { MoreVertical, File, Trash2, Edit } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

interface PdfCardProps {
  id?: string;
  filename?: string;
  thumbnailUrl?: string;
  dateUploaded?: string;
  onOpen?: (id: string) => void;
  onDelete?: (id: string) => void;
  onRename?: (id: string) => void;
}

const PdfCard = ({
  id = "pdf-1",
  filename = "Document.pdf",
  thumbnailUrl = "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&q=80",
  dateUploaded = "Today",
  onOpen = () => {},
  onDelete = () => {},
  onRename = () => {},
}: PdfCardProps) => {
  return (
    <Card className="w-full max-w-[170px] overflow-hidden bg-background border hover:shadow-md transition-shadow">
      <div className="relative h-36 cursor-pointer" onClick={() => onOpen(id)}>
        {thumbnailUrl ? (
          <div className="h-full w-full overflow-hidden bg-muted">
            <img
              src={thumbnailUrl}
              alt={filename}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted">
            <File className="h-16 w-16 text-muted-foreground" />
          </div>
        )}

        <div className="absolute top-2 right-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm"
              >
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onRename(id)}>
                <Edit className="mr-2 h-4 w-4" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <CardContent className="p-3">
        <div className="space-y-1">
          <h3 className="font-medium text-sm truncate" title={filename}>
            {filename}
          </h3>
          <p className="text-xs text-muted-foreground">{dateUploaded}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default PdfCard;
