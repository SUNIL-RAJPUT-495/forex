import React, { useState, useRef } from 'react';
import { Upload, Cloud, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface UploadBoxProps {
  text: string;
  onUpload: (fileName: string) => void;
  isUploaded?: boolean;
  icon?: 'upload' | 'cloud';
  className?: string;
}

export const UploadBox: React.FC<UploadBoxProps> = ({
  text,
  onUpload,
  isUploaded = false,
  icon = 'upload',
  className = ''
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      
      // Simulate fake screenshot detection (10% chance)
      const isFakeDetected = Math.random() < 0.1;
      
      if (isFakeDetected) {
        toast({
          variant: "destructive",
          title: "Fake screenshot detected! Account closed.",
          description: "Session terminated for security reasons."
        });
        return;
      }
      
      onUpload(file.name);
      toast({
        title: "File uploaded successfully",
        description: `${file.name} has been uploaded.`,
        className: "bg-success text-success-foreground"
      });
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleUpload(e.dataTransfer.files);
  };

  const IconComponent = icon === 'cloud' ? Cloud : Upload;

  return (
    <div
      className={`upload-box ${isDragOver ? 'bg-primary/20' : ''} ${className}`}
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        onChange={(e) => handleUpload(e.target.files)}
      />
      
      <div className="flex flex-col items-center space-y-2">
        {isUploaded ? (
          <Check size={24} className="text-success" />
        ) : (
          <IconComponent size={24} className="text-primary" />
        )}
        <p className="text-sm text-center">
          {isUploaded ? 'File uploaded successfully' : text}
        </p>
      </div>
    </div>
  );
};