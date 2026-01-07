import { useState, useEffect } from 'react';
import { Plus, Trash2, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Course {
  id: string;
  semester_id: string;
  name: string;
  credits: number;
  grade: string;
}

interface Semester {
  id: string;
  name: string;
  courses: Course[];
}

const GRADE_POINTS: Record<string, number> = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'F': 0.0
};

export function CGPACalculator() {
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data: semestersData } = await supabase
        .from('semesters')
        .select('*')
        .order('created_at');

      const { data: coursesData } = await supabase
        .from('courses')
        .select('*');

      if (semestersData) {
        const semestersWithCourses = semestersData.map(sem => ({
          id: sem.id,
          name: sem.name,
          courses: coursesData?.filter(c => c.semester_id === sem.id) || []
        }));
        setSemesters(semestersWithCourses);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addSemester = async () => {
    const name = `Semester ${semesters.length + 1}`;
    const { data } = await supabase
      .from('semesters')
      .insert([{ name }])
      .select()
      .maybeSingle();

    if (data) {
      setSemesters([...semesters, { id: data.id, name: data.name, courses: [] }]);
    }
  };

  const deleteSemester = async (id: string) => {
    await supabase.from('semesters').delete().eq('id', id);
    setSemesters(semesters.filter(s => s.id !== id));
  };

  const addCourse = async (semesterId: string) => {
    const { data } = await supabase
      .from('courses')
      .insert([{ semester_id: semesterId, name: 'New Course', credits: 3, grade: 'A' }])
      .select()
      .maybeSingle();

    if (data) {
      setSemesters(semesters.map(sem =>
        sem.id === semesterId
          ? { ...sem, courses: [...sem.courses, data] }
          : sem
      ));
    }
  };

  const updateCourse = async (semesterId: string, courseId: string, field: string, value: any) => {
    await supabase
      .from('courses')
      .update({ [field]: value })
      .eq('id', courseId);

    setSemesters(semesters.map(sem =>
      sem.id === semesterId
        ? {
            ...sem,
            courses: sem.courses.map(c =>
              c.id === courseId ? { ...c, [field]: value } : c
            )
          }
        : sem
    ));
  };

  const deleteCourse = async (semesterId: string, courseId: string) => {
    await supabase.from('courses').delete().eq('id', courseId);
    setSemesters(semesters.map(sem =>
      sem.id === semesterId
        ? { ...sem, courses: sem.courses.filter(c => c.id !== courseId) }
        : sem
    ));
  };

  const calculateSemesterGPA = (courses: Course[]) => {
    if (courses.length === 0) return 0;
    const totalPoints = courses.reduce((sum, c) => sum + (GRADE_POINTS[c.grade] || 0) * c.credits, 0);
    const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
    return totalCredits > 0 ? totalPoints / totalCredits : 0;
  };

  const calculateCGPA = () => {
    const allCourses = semesters.flatMap(s => s.courses);
    return calculateSemesterGPA(allCourses);
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">CGPA Calculator</h2>
        <button
          onClick={addSemester}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-xl hover:from-sky-500 hover:to-blue-600 transition-all font-medium"
        >
          <Plus size={20} />
          Add Semester
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-sky-100 to-blue-100 rounded-xl p-6 border border-sky-200">
          <div className="text-sky-700 text-sm font-semibold mb-2">Total Semesters</div>
          <div className="text-3xl font-bold text-slate-800">{semesters.length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl p-6 border border-green-200">
          <div className="text-green-700 text-sm font-semibold mb-2">Total Courses</div>
          <div className="text-3xl font-bold text-slate-800">
            {semesters.reduce((sum, s) => sum + s.courses.length, 0)}
          </div>
        </div>
        <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl p-6 border border-violet-200">
          <div className="flex items-center gap-2 text-violet-700 text-sm font-semibold mb-2">
            <TrendingUp size={16} />
            Current CGPA
          </div>
          <div className="text-3xl font-bold text-slate-800">
            {calculateCGPA().toFixed(2)}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {semesters.map(semester => (
          <div key={semester.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h3 className="font-bold text-slate-800">{semester.name}</h3>
                <span className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm font-medium">
                  GPA: {calculateSemesterGPA(semester.courses).toFixed(2)}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => addCourse(semester.id)}
                  className="px-3 py-1 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors text-sm font-medium"
                >
                  + Course
                </button>
                <button
                  onClick={() => deleteSemester(semester.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="p-4">
              {semester.courses.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  No courses added yet. Click "+ Course" to add one.
                </div>
              ) : (
                <div className="space-y-3">
                  {semester.courses.map(course => (
                    <div key={course.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <input
                        type="text"
                        value={course.name}
                        onChange={(e) => updateCourse(semester.id, course.id, 'name', e.target.value)}
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-400"
                        placeholder="Course Name"
                      />
                      <input
                        type="number"
                        value={course.credits}
                        onChange={(e) => updateCourse(semester.id, course.id, 'credits', parseInt(e.target.value) || 0)}
                        className="w-20 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-400"
                        placeholder="Credits"
                        min="1"
                        max="6"
                      />
                      <select
                        value={course.grade}
                        onChange={(e) => updateCourse(semester.id, course.id, 'grade', e.target.value)}
                        className="w-24 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-400"
                      >
                        {Object.keys(GRADE_POINTS).map(grade => (
                          <option key={grade} value={grade}>{grade}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => deleteCourse(semester.id, course.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {semesters.length === 0 && (
        <div className="text-center py-12 bg-slate-50 rounded-xl border-2 border-dashed border-slate-300">
          <div className="text-slate-400 mb-4">No semesters added yet</div>
          <button
            onClick={addSemester}
            className="px-6 py-3 bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-xl hover:from-sky-500 hover:to-blue-600 transition-all font-medium"
          >
            Add Your First Semester
          </button>
        </div>
      )}
    </div>
  );
}
