
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Subject } from '@/types';

interface AddSubjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (subject: Subject) => void;
}



const iconOptions = [
  { value: 'Calculator', label: 'Calculator' },
  { value: 'Atom', label: 'Atom' },
  { value: 'Zap', label: 'Zap' },
  { value: 'Flask Round', label: 'Flask Round' },
];

const AddSubjectModal: React.FC<AddSubjectModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && selectedColor && selectedIcon) {
      const newSubject: Subject = {
        id: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        icon: selectedIcon,
       
      };
      onAdd(newSubject);
      setName('');
      setSelectedColor('');
      setSelectedIcon('');
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Subject</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Subject Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => {
                const input = e.target.value;
                const onlyLetters = input.replace(/[^A-Za-z\s]/g, ''); // remove numbers/special characters
                setName(onlyLetters);
              }}
              placeholder="Enter subject name"
              required
            />
          </div>

          
        
          
          <div>
            <Label htmlFor="icon">Icon</Label>
            <Select value={selectedIcon} onValueChange={setSelectedIcon} required>
              <SelectTrigger>
                <SelectValue placeholder="Select an icon" />
              </SelectTrigger>
              <SelectContent>
                {iconOptions.map((icon) => (
                  <SelectItem key={icon.value} value={icon.value}>
                    {icon.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Add Subject</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddSubjectModal;
