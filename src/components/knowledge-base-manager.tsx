"use client";

import { useState, useContext } from "react";
import { Button } from "@/components/ui/button";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Trash2, FileText, Loader2, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { KnowledgeFile } from "@/types";
import { AppContext } from "@/context/app-context";
import { uploadKnowledgeBase } from "@/ai/flows/upload-knowledge-base";
import { useLanguage } from "@/hooks/use-language";

export function KnowledgeBaseManager() {
  const { files, setFiles } = useContext(AppContext);
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isUploading, setIsUploading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };
  
  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith("text/")) {
      toast({
        variant: "destructive",
        title: t('error'),
        description: t('knowledge_base.text_only_error'),
      });
      return;
    }
    
    setIsUploading(true);

    const readerDataUrl = new FileReader();
    const readerText = new FileReader();
    
    readerDataUrl.onload = (eData) => {
      const dataUri = eData.target?.result as string;

      readerText.onload = async (eText) => {
        const content = eText.target?.result as string;

        try {
          // Call GenAI flow
          await uploadKnowledgeBase({ fileDataUri: dataUri });
          
          const newFile: KnowledgeFile = {
            id: new Date().toISOString() + file.name,
            name: file.name,
            type: file.type,
            size: file.size,
            content: content,
            dataUri: dataUri,
          };
  
          setFiles((prevFiles) => [...prevFiles, newFile]);
          toast({
            title: t('success'),
            description: t('knowledge_base.upload_success', { fileName: file.name }),
          });
        } catch(error) {
            console.error("Upload failed", error);
            toast({
                variant: "destructive",
                title: t('error'),
                description: t('knowledge_base.upload_fail'),
            });
        } finally {
            setIsUploading(false);
            setOpen(false);
        }
      };
      readerText.readAsText(file);
    };
    readerDataUrl.readAsDataURL(file);
  };

  const deleteFile = (id: string) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.id !== id));
    toast({
      title: t('success'),
      description: t('knowledge_base.delete_success'),
    });
  };

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{t('knowledge_base.title')}</CardTitle>
          <CardDescription>{t('knowledge_base.description')}</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" />
              {t('knowledge_base.upload_button')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('knowledge_base.modal_title')}</DialogTitle>
              <DialogDescription>{t('knowledge_base.modal_description')}</DialogDescription>
            </DialogHeader>
            <div className="grid w-full items-center gap-1.5 py-4">
              <Label htmlFor="knowledge-file">{t('knowledge_base.file_label')}</Label>
              <Input id="knowledge-file" type="file" onChange={handleFileChange} disabled={isUploading} accept="text/*,.pdf" />
              <p className="text-sm text-muted-foreground flex items-center gap-1.5 pt-2"><Info className="h-4 w-4" /> {t('knowledge_base.text_only_info')}</p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>{t('cancel')}</Button>
              <Button disabled>
                {isUploading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('uploading')}
                  </>
                ) : (
                  t('knowledge_base.upload_button')
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>{t('knowledge_base.table_name')}</TableHead>
              <TableHead>{t('knowledge_base.table_type')}</TableHead>
              <TableHead>{t('knowledge_base.table_size')}</TableHead>
              <TableHead className="text-right">{t('knowledge_base.table_actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {files.length > 0 ? (
              files.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </TableCell>
                  <TableCell className="font-medium">{file.name}</TableCell>
                  <TableCell>{file.type}</TableCell>
                  <TableCell>{formatBytes(file.size)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteFile(file.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">{t('delete')}</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  {t('knowledge_base.no_files')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
