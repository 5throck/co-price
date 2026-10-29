"use client";

/**
 * Educational Tooltip Component
 * 교육용 툴팁 - 개념 설명, 계산 공식, 학습 가이드 제공
 */
import React, { useState, useRef, useEffect } from "react";
import { Info, HelpCircle, BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

interface EducationalTooltipProps {
  /** 툴팁에 표시할 키 (i18n) */
  termKey: string;
  /** 툴팁 내용 직접 전달 (i18n 대신 사용) */
  content?: string;
  /** 표시할 아이콘 타입 */
  icon?: "info" | "help" | "book";
  /** 툴팁 위치 */
  position?: "top" | "bottom" | "left" | "right";
  /** 추가 CSS 클래스 */
  className?: string;
  /** 폼ULA 표시 여부 */
  showFormula?: boolean;
  /** 관련 용어 키 목록 */
  relatedTerms?: string[];
}

export default function EducationalTooltip({
  termKey,
  content,
  icon = "info",
  position = "top",
  className = "",
  showFormula = false,
  relatedTerms = [],
}: EducationalTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const { t, locale } = useI18n();

  const IconComponent = {
    info: Info,
    help: HelpCircle,
    book: BookOpen,
  }[icon];

  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const tooltipEl = tooltipRef.current;
      
      if (tooltipEl) {
        const tooltipRect = tooltipEl.getBoundingClientRect();
        let x = rect.left + rect.width / 2 - tooltipRect.width / 2;
        let y = rect.top - tooltipRect.height - 8;
        
        if (position === "bottom") {
          y = rect.bottom + 8;
        } else if (position === "left") {
          x = rect.left - tooltipRect.width - 8;
          y = rect.top + rect.height / 2 - tooltipRect.height / 2;
        } else if (position === "right") {
          x = rect.right + 8;
          y = rect.top + rect.height / 2 - tooltipRect.height / 2;
        }
        
        // 화면 경계 보정
        x = Math.max(8, Math.min(x, window.innerWidth - tooltipRect.width - 8));
        y = Math.max(8, Math.min(y, window.innerHeight - tooltipRect.height - 8));
        
        setTooltipPosition({ x, y });
      }
    }
  }, [isOpen, position]);

  // 외부 클릭으로 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const tooltipContent = content || t(`glossary_${termKey}_definition`);
  const formula = showFormula ? t(`glossary_${termKey}_formula`) : null;

  return (
    <>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className={`inline-flex items-center justify-center w-4 h-4 rounded-full 
          bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors
          ${className}`}
        aria-label={t(`glossary_${termKey}_title`)}
      >
        <IconComponent size={12} />
      </button>

      {isOpen && (
        <div
          ref={tooltipRef}
          style={{
            position: "fixed",
            left: tooltipPosition.x,
            top: tooltipPosition.y,
            zIndex: 9999,
          }}
          className="w-72 p-3 bg-gray-900 border border-white/10 rounded-xl shadow-2xl
            animate-in fade-in zoom-in-95 duration-200"
        >
          {/* 헤더 */}
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10">
            <BookOpen size={14} className="text-blue-400" />
            <span className="text-xs font-bold text-white">
              {t(`glossary_${termKey}_title`)}
            </span>
          </div>

          {/* 정의 */}
          <p className="text-small text-gray-300 leading-relaxed mb-2">
            {tooltipContent}
          </p>

          {/* 공식 */}
          {formula && formula !== `glossary_${termKey}_formula` && (
            <div className="mt-2 p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <span className="text-caption text-blue-400 font-bold uppercase tracking-wider">
                Formula
              </span>
              <p className="text-small text-blue-300 font-mono mt-1">
                {formula}
              </p>
            </div>
          )}

          {/* 관련 용어 */}
          {relatedTerms.length > 0 && (
            <div className="mt-2 pt-2 border-t border-white/10">
              <span className="text-caption text-gray-500 font-bold uppercase tracking-wider">
                Related
              </span>
              <div className="flex flex-wrap gap-1 mt-1">
                {relatedTerms.map((term) => (
                  <span
                    key={term}
                    className="text-caption px-1.5 py-0.5 bg-white/5 rounded text-gray-400"
                  >
                    {t(`glossary_${term}_title`)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 하단 안내 */}
          <div className="mt-2 pt-2 border-t border-white/10">
            <p className="text-caption text-gray-500">
              Click to learn more in Glossary
            </p>
          </div>
        </div>
      )}
    </>
  );
}
