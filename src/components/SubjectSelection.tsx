
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Subject } from '@/types';
import AddSubjectModal from './AddSubjectModal';
import * as Icons from 'lucide-react';



interface SubjectSelectionProps {
  isAdmin: boolean;
}

// Updated subjects list
const defaultSubjects: Subject[] = [
  { id: 'maths', name: 'Maths', icon: 'Calculator' },
  { id: 'biology', name: 'Biology', icon: 'Atom' },
  { id: 'physics', name: 'Physics', icon: 'Zap' },
  { id: 'chemistry', name: 'Chemistry', icon: 'FlaskRound' },
];


const SubjectSelection: React.FC<SubjectSelectionProps> = ({ isAdmin }) => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState<Subject[]>(defaultSubjects);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleSubjectClick = (subjectId: string) => {
    navigate(`/subject/${subjectId}`);
  };

  const handleAddSubject = (subject: Subject) => {
    setSubjects([...subjects, subject]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-900">Select Subject</h1>
        {isAdmin && (
          <Button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Subject
          </Button>
        )}
      </div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
{subjects.map((subject) => {
  const LucideIcon = (Icons as any)[subject.icon] || Icons.HelpCircle;
  return (
    <Card
      key={subject.id}
      className="cursor-pointer hover:shadow-lg transition-shadow flex flex-col items-center justify-center py-6"
      onClick={() => handleSubjectClick(subject.id)}
    >
      <LucideIcon className="w-8 h-8 text-blue-600 mb-2" />   {/* smaller icon and less margin */}
      <div className="bg-blue-100 text-blue-800 px-5 py-2 rounded-full text-lg font-semibold">
        {subject.name}   {/* larger text */}
      </div>
    </Card>
  );
})}


  
</div>



      <AddSubjectModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddSubject}
      />
    </div>
  );
};

export default SubjectSelection;
