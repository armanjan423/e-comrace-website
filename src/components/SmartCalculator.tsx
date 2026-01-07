import { useState } from 'react';
import { Delete, History, X } from 'lucide-react';
import { CalculatorHistory } from '../types/app';

export function SmartCalculator() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState<CalculatorHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isScientific, setIsScientific] = useState(false);

  const handleNumber = (num: string) => {
    setDisplay(prev => (prev === '0' ? num : prev + num));
  };

  const handleOperator = (op: string) => {
    setExpression(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleEquals = () => {
    try {
      const fullExpression = expression + display;
      const result = eval(fullExpression.replace('×', '*').replace('÷', '/'));
      const resultStr = String(result);

      setHistory(prev => [{
        expression: fullExpression,
        result: resultStr,
        timestamp: new Date().toLocaleString()
      }, ...prev].slice(0, 20));

      setDisplay(resultStr);
      setExpression('');
    } catch {
      setDisplay('Error');
      setExpression('');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
  };

  const handleDelete = () => {
    setDisplay(prev => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  const handleScientific = (func: string) => {
    try {
      const num = parseFloat(display);
      let result: number;

      switch(func) {
        case 'sin': result = Math.sin(num * Math.PI / 180); break;
        case 'cos': result = Math.cos(num * Math.PI / 180); break;
        case 'tan': result = Math.tan(num * Math.PI / 180); break;
        case 'sqrt': result = Math.sqrt(num); break;
        case 'square': result = num * num; break;
        case 'log': result = Math.log10(num); break;
        case 'ln': result = Math.log(num); break;
        default: result = num;
      }

      setDisplay(String(result));
    } catch {
      setDisplay('Error');
    }
  };

  const Button = ({ value, onClick, className = '', span = false }: any) => (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 active:scale-95 ${
        span ? 'col-span-2' : ''
      } ${className}`}
    >
      {value}
    </button>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Smart Calculator</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setIsScientific(!isScientific)}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors"
          >
            {isScientific ? 'Basic' : 'Scientific'}
          </button>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <History size={20} />
          </button>
        </div>
      </div>

      {showHistory && history.length > 0 && (
        <div className="mb-6 bg-slate-50 rounded-xl p-4 max-h-48 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-700">History</h3>
            <button
              onClick={() => setHistory([])}
              className="text-sm text-red-500 hover:text-red-600"
            >
              Clear All
            </button>
          </div>
          <div className="space-y-2">
            {history.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setDisplay(item.result)}
                className="p-2 bg-white rounded-lg cursor-pointer hover:bg-sky-50 transition-colors"
              >
                <div className="text-sm text-slate-600">{item.expression}</div>
                <div className="font-semibold text-slate-800">= {item.result}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 shadow-lg border border-slate-200">
        <div className="mb-4">
          {expression && (
            <div className="text-right text-slate-500 text-sm mb-1 min-h-5">
              {expression}
            </div>
          )}
          <div className="bg-white rounded-xl p-4 text-right text-3xl font-bold text-slate-800 border-2 border-slate-200 min-h-16 flex items-center justify-end overflow-x-auto">
            {display}
          </div>
        </div>

        {isScientific && (
          <div className="grid grid-cols-4 gap-2 mb-4">
            <Button value="sin" onClick={() => handleScientific('sin')} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
            <Button value="cos" onClick={() => handleScientific('cos')} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
            <Button value="tan" onClick={() => handleScientific('tan')} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
            <Button value="√" onClick={() => handleScientific('sqrt')} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
            <Button value="x²" onClick={() => handleScientific('square')} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
            <Button value="log" onClick={() => handleScientific('log')} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
            <Button value="ln" onClick={() => handleScientific('ln')} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
            <Button value="π" onClick={() => handleNumber(String(Math.PI))} className="bg-sky-100 text-sky-700 hover:bg-sky-200" />
          </div>
        )}

        <div className="grid grid-cols-4 gap-2">
          <Button value="C" onClick={handleClear} className="bg-red-500 text-white hover:bg-red-600" />
          <Button value={<Delete size={20} />} onClick={handleDelete} className="bg-slate-200 text-slate-700 hover:bg-slate-300" />
          <Button value="÷" onClick={() => handleOperator('÷')} className="bg-slate-200 text-slate-700 hover:bg-slate-300" />
          <Button value="×" onClick={() => handleOperator('×')} className="bg-slate-200 text-slate-700 hover:bg-slate-300" />

          <Button value="7" onClick={() => handleNumber('7')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="8" onClick={() => handleNumber('8')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="9" onClick={() => handleNumber('9')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="-" onClick={() => handleOperator('-')} className="bg-slate-200 text-slate-700 hover:bg-slate-300" />

          <Button value="4" onClick={() => handleNumber('4')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="5" onClick={() => handleNumber('5')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="6" onClick={() => handleNumber('6')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="+" onClick={() => handleOperator('+')} className="bg-slate-200 text-slate-700 hover:bg-slate-300" />

          <Button value="1" onClick={() => handleNumber('1')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="2" onClick={() => handleNumber('2')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="3" onClick={() => handleNumber('3')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="=" onClick={handleEquals} className="bg-gradient-to-r from-sky-400 to-blue-500 text-white hover:from-sky-500 hover:to-blue-600 row-span-2" />

          <Button value="0" onClick={() => handleNumber('0')} span className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
          <Button value="." onClick={() => handleNumber('.')} className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200" />
        </div>
      </div>
    </div>
  );
}
