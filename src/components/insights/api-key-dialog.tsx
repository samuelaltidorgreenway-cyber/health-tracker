"use client";

import { useState, useEffect } from "react";
import { Eye, EyeOff, Trash2, Key } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "healthlog_anthropic_key";

export function useApiKey() {
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setApiKey(stored);
  }, []);

  const saveKey = (key: string) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem(STORAGE_KEY, key);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return { apiKey, saveKey };
}

interface ApiKeyDialogProps {
  apiKey: string;
  onSave: (key: string) => void;
}

export function ApiKeyDialog({ apiKey, onSave }: ApiKeyDialogProps) {
  const [input, setInput] = useState(apiKey);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setInput(apiKey);
  }, [apiKey]);

  return (
    <div className="flex items-center gap-2">
      <Key className="h-4 w-4 text-gray-400 shrink-0" />
      <div className="relative flex-1">
        <Input
          type={visible ? "text" : "password"}
          placeholder="sk-ant-..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="pr-10 text-sm"
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {input !== apiKey && (
        <Button size="sm" onClick={() => onSave(input)}>
          Save
        </Button>
      )}
      {apiKey && (
        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            setInput("");
            onSave("");
          }}
        >
          <Trash2 className="h-4 w-4 text-gray-400" />
        </Button>
      )}
    </div>
  );
}
