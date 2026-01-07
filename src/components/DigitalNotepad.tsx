import { useState, useEffect } from 'react';
import { Plus, Save, Trash2, Download, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Note } from '../types/app';

export function DigitalNotepad() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const { data } = await supabase
        .from('notes')
        .select('*')
        .order('updated_at', { ascending: false });

      if (data) {
        setNotes(data);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewNote = () => {
    setSelectedNote(null);
    setTitle('');
    setContent('');
  };

  const saveNote = async () => {
    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }

    setSaving(true);
    try {
      if (selectedNote) {
        const { data } = await supabase
          .from('notes')
          .update({ title, content, updated_at: new Date().toISOString() })
          .eq('id', selectedNote.id)
          .select()
          .maybeSingle();

        if (data) {
          setNotes(notes.map(n => n.id === data.id ? data : n));
          setSelectedNote(data);
        }
      } else {
        const { data } = await supabase
          .from('notes')
          .insert([{ title, content }])
          .select()
          .maybeSingle();

        if (data) {
          setNotes([data, ...notes]);
          setSelectedNote(data);
        }
      }
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setSaving(false);
    }
  };

  const deleteNote = async (id: string) => {
    if (!confirm('Delete this note?')) return;

    await supabase.from('notes').delete().eq('id', id);
    setNotes(notes.filter(n => n.id !== id));

    if (selectedNote?.id === id) {
      createNewNote();
    }
  };

  const selectNote = (note: Note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  const exportAsText = () => {
    const text = `${title}\n\n${content}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || 'note'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Digital Notepad</h2>
        <button
          onClick={createNewNote}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-xl hover:from-sky-500 hover:to-blue-600 transition-all font-medium"
        >
          <Plus size={20} />
          New Note
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 p-4 max-h-[600px] overflow-y-auto">
          <h3 className="font-semibold text-slate-700 mb-4">Your Notes ({notes.length})</h3>

          {notes.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <FileText size={48} className="mx-auto mb-3 opacity-50" />
              <div>No notes yet</div>
              <div className="text-sm mt-1">Create your first note to get started</div>
            </div>
          ) : (
            <div className="space-y-2">
              {notes.map(note => (
                <div
                  key={note.id}
                  onClick={() => selectNote(note)}
                  className={`p-3 rounded-lg cursor-pointer transition-all border-2 ${
                    selectedNote?.id === note.id
                      ? 'border-sky-400 bg-sky-50'
                      : 'border-transparent hover:bg-slate-50'
                  }`}
                >
                  <div className="font-semibold text-slate-800 truncate">{note.title}</div>
                  <div className="text-sm text-slate-500 truncate mt-1">{note.content}</div>
                  <div className="text-xs text-slate-400 mt-2">
                    {new Date(note.updated_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note Title"
              className="flex-1 text-2xl font-bold text-slate-800 focus:outline-none placeholder:text-slate-300"
            />
            <div className="flex gap-2 ml-4">
              <button
                onClick={saveNote}
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:bg-slate-300"
              >
                <Save size={18} />
                {saving ? 'Saving...' : 'Save'}
              </button>
              {selectedNote && (
                <>
                  <button
                    onClick={exportAsText}
                    className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
                  >
                    <Download size={18} />
                    Export
                  </button>
                  <button
                    onClick={() => deleteNote(selectedNote.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </>
              )}
            </div>
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your note here..."
            className="w-full h-[500px] p-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-sky-400 resize-none text-slate-700 leading-relaxed"
          />

          <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
            <div>
              {content.length} characters · {content.split(/\s+/).filter(w => w).length} words
            </div>
            {selectedNote && (
              <div>
                Last saved: {new Date(selectedNote.updated_at).toLocaleString()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
