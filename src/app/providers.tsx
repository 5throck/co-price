"use client";

import { SessionProvider } from "next-auth/react";
import { I18nProvider } from "@/lib/i18n/I18nContext";
import { LearningModeProvider } from "@/components/common/LearningMode";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <I18nProvider>
        <LearningModeProvider>
          {children}
        </LearningModeProvider>
      </I18nProvider>
    </SessionProvider>
  );
}
