"use client";

import React, { useState, useCallback } from "react";
import { 
  Plus, 
  Trash2, 
  ChevronRight, 
  ChevronDown, 
  Settings, 
  Save, 
  FileJson,
  FlaskConical,
  AlertCircle,
  HelpCircle
} from "lucide-react";
import { SimulationState, BusinessRule, RuleCondition, RuleEvent } from "@/lib/types";

interface Props {
  state: SimulationState;
  onUpdateRules: (rules: BusinessRule[]) => void;
}

const OPERATORS = [
  { value: "equal", label: "Equals (==)" },
  { value: "notEqual", label: "Not Equals (!=)" },
  { value: "in", label: "In Array" },
  { value: "notIn", label: "Not In Array" },
  { value: "lessThan", label: "Less Than (<)" },
  { value: "lessThanInclusive", label: "Less Than or Equal (<=)" },
  { value: "greaterThan", label: "Greater Than (>)" },
  { value: "greaterThanInclusive", label: "Greater Than or Equal (>=)" },
];

const FACTS = [
  { value: "region", label: "Region (KR/US/GLOBAL)" },
  { value: "category", label: "Category (Mfg/Sales/Admin/Exec)" },
  { value: "title", label: "Job Title" },
  { value: "baseSalary", label: "Base Salary" },
];

export default function RuleEditorTab({ state, onUpdateRules }: Props) {
  const [selectedRuleId, setSelectedRuleId] = useState<string | null>(state.rules[0]?.id || null);

  const selectedRule = state.rules.find(r => r.id === selectedRuleId);

  const addRule = () => {
    const newRule: BusinessRule = {
      id: `rule-${Date.now()}`,
      name: "New Business Rule",
      priority: 1,
      conditions: { all: [] },
      event: { type: "SET_PARAMS", params: {} }
    };
    onUpdateRules([...state.rules, newRule]);
    setSelectedRuleId(newRule.id);
  };

  const updateRule = (id: string, patch: Partial<BusinessRule>) => {
    onUpdateRules(state.rules.map(r => r.id === id ? { ...r, ...patch } : r));
  };

  const removeRule = (id: string) => {
    const nextRules = state.rules.filter(r => r.id !== id);
    onUpdateRules(nextRules);
    if (selectedRuleId === id) setSelectedRuleId(nextRules[0]?.id || null);
  };

  return (
    <div className="flex h-full bg-slate-950 text-white overflow-hidden animate-fade-in">
      {/* Sidebar: Rule List */}
      <div className="w-64 border-r border-white/5 flex flex-col bg-black/20">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-400">Rules Library</h2>
          <button onClick={addRule} className="p-1 hover:bg-white/10 rounded transition-colors text-blue-400">
            <Plus size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {state.rules.map(rule => (
            <div
              key={rule.id}
              onClick={() => setSelectedRuleId(rule.id)}
              className={`w-full text-left p-3 rounded-xl transition-all group relative cursor-pointer ${
                selectedRuleId === rule.id 
                ? "bg-blue-600/20 border border-blue-500/30 text-white" 
                : "hover:bg-white/5 text-gray-500 hover:text-gray-300 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-2">
                <FileJson size={14} className={selectedRuleId === rule.id ? "text-blue-400" : "text-gray-600"} />
                <span className="text-xs font-bold truncate">{rule.name}</span>
              </div>
              <p className="text-[9px] mt-1 opacity-50 font-mono">{rule.id}</p>
              <button 
                onClick={(e) => { e.stopPropagation(); removeRule(rule.id); }}
                className="absolute right-2 top-2 p-1 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content: Rule Builder */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedRule ? (
          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {/* Rule Header */}
            <div className="flex items-start justify-between border-b border-white/5 pb-6">
              <div className="space-y-1">
                <input 
                  value={selectedRule.name}
                  onChange={(e) => updateRule(selectedRule.id, { name: e.target.value })}
                  className="bg-transparent text-2xl font-black text-white focus:outline-none border-b border-transparent focus:border-blue-500/50 transition-all placeholder:text-gray-700 w-full"
                  placeholder="Enter rule name..."
                />
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Priority</span>
                    <input 
                      type="number"
                      value={selectedRule.priority || 1}
                      onChange={(e) => updateRule(selectedRule.id, { priority: parseInt(e.target.value) })}
                      className="bg-white/5 border border-white/10 rounded px-2 py-0.5 text-xs font-bold w-16 focus:outline-none focus:border-blue-500/30"
                    />
                  </div>
                  <div className="h-3 w-[1px] bg-white/10" />
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    ID: {selectedRule.id}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn-premium py-2 px-4 flex items-center gap-2">
                  <Save size={14} /> <span>Save Changes</span>
                </button>
              </div>
            </div>

            {/* Condition Builder */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Settings size={16} className="text-blue-400" />
                <h3 className="text-sm font-black uppercase tracking-widest text-white">Conditions</h3>
                <HelpCircle size={14} className="text-gray-600 cursor-help" />
              </div>
              
              <div className="card p-6 bg-black/40 border-l-4 border-blue-500">
                <ConditionGroupEditor 
                  condition={selectedRule.conditions} 
                  onUpdate={(c) => updateRule(selectedRule.id, { conditions: c })}
                />
              </div>
            </div>

            {/* Event Definitions */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <FlaskConical size={16} className="text-purple-400" />
                <h3 className="text-sm font-black uppercase tracking-widest text-white">Event & Outcome</h3>
              </div>
              <div className="card p-6 bg-black/40 border-l-4 border-purple-500">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block">Event Type</label>
                      <input 
                        value={selectedRule.event.type}
                        onChange={(e) => updateRule(selectedRule.id, { event: { ...selectedRule.event, type: e.target.value } })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/30"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block">Trigger Parameters (JSON)</label>
                    <textarea 
                      key={selectedRule.id}
                      defaultValue={JSON.stringify(selectedRule.event.params, null, 2)}
                      onBlur={(e) => {
                        try {
                          const params = JSON.parse(e.target.value);
                          updateRule(selectedRule.id, { event: { ...selectedRule.event, params } });
                        } catch (err) {
                           console.error("Invalid JSON in Rule Editor", err);
                        }
                      }}
                      rows={6}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-purple-500/30 resize-none h-40"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Credits Section */}
            <div className="pt-12 border-t border-white/5 opacity-50 flex items-center justify-between">
              <div className="text-[10px] font-medium text-gray-400 flex items-center gap-4 uppercase tracking-widest">
                <span>© 2026 AIG Rule Engine</span>
                <div className="w-1 h-1 rounded-full bg-gray-700" />
                <span>Powered by json-rules-engine & mathjs</span>
                <div className="w-1 h-1 rounded-full bg-gray-700" />
                <span>UI based on json-rule-editor (MIT)</span>
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/CacheControl/json-rules-engine" className="text-[10px] hover:text-white transition-colors">Documentation</a>
                <a href="#" className="text-[10px] hover:text-white transition-colors">Licenses</a>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
            <AlertCircle size={48} strokeWidth={1} className="mb-4 opacity-20" />
            <p className="text-sm font-bold uppercase tracking-widest opacity-50">Select or create a rule to begin editing</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ConditionGroupEditor({ condition, onUpdate }: { condition: RuleCondition, onUpdate: (c: RuleCondition) => void }) {
  const isAll = !!condition.all;
  const conditions = condition.all || condition.any || [];

  const toggleType = () => {
    if (isAll) {
      onUpdate({ any: conditions });
    } else {
      onUpdate({ all: conditions });
    }
  };

  const addRow = () => {
    const newCond: RuleCondition = { fact: "region", operator: "equal", value: "" };
    if (isAll) onUpdate({ all: [...conditions, newCond] });
    else onUpdate({ any: [...conditions, newCond] });
  };

  const updateRow = (idx: number, patch: RuleCondition) => {
    const next = [...conditions];
    next[idx] = { ...next[idx], ...patch };
    if (isAll) onUpdate({ all: next });
    else onUpdate({ any: next });
  };

  const removeRow = (idx: number) => {
    const next = conditions.filter((_, i: number) => i !== idx);
    if (isAll) onUpdate({ all: next });
    else onUpdate({ any: next });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button 
          onClick={toggleType}
          className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all border ${
            isAll ? "bg-blue-500 text-white border-blue-400" : "bg-orange-500 text-white border-orange-400"
          }`}
        >
          {isAll ? "Match ALL (AND)" : "Match ANY (OR)"}
        </button>
        <button 
          onClick={addRow}
          className="ml-auto text-[10px] font-black text-blue-400 hover:text-blue-300 uppercase tracking-widest flex items-center gap-1"
        >
          <Plus size={12} /> Add Condition
        </button>
      </div>

      <div className="space-y-2">
        {conditions.map((cond: RuleCondition, i: number) => (
          <div key={i} className="flex items-center gap-2 group">
            {cond.all || cond.any ? (
              <div className="flex-1 pl-4 border-l border-white/10 py-2">
                <ConditionGroupEditor condition={cond} onUpdate={(c) => updateRow(i, c)} />
              </div>
            ) : (
              <>
                <select 
                  value={cond.fact}
                  onChange={(e) => updateRow(i, { fact: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500/30 flex-1"
                >
                  {FACTS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
                </select>
                <select 
                  value={cond.operator}
                  onChange={(e) => updateRow(i, { operator: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500/30 flex-1"
                >
                  {OPERATORS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <input 
                  value={cond.value}
                  onChange={(e) => updateRow(i, { value: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500/30 flex-1"
                  placeholder="Value"
                />
                <button 
                  onClick={() => removeRow(i)}
                  className="p-1.5 text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        ))}

        {conditions.length === 0 && (
          <p className="text-[10px] text-gray-600 italic py-2">No conditions added to this group.</p>
        )}
      </div>
    </div>
  );
}
