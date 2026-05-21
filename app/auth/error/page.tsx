import Link from "next/link";
import { ROUTES } from "@/shared/constants/routes";

export const metadata = { title: "Error de autenticación — Ambulante" };

const ERROR_MESSAGES: Record<string, { title: string; body: string }> = {
  missing_code: {
    title: "Enlace inválido",
    body: "El enlace que seguiste no tiene los datos necesarios para iniciar sesión. Pedí uno nuevo.",
  },
  exchange_failed: {
    title: "Error al iniciar sesión",
    body: "No pudimos completar el inicio de sesión. El enlace puede haber sido usado antes o ser inválido.",
  },
  missing_token: {
    title: "Enlace incompleto",
    body: "El enlace de confirmación está incompleto. Revisá tu bandeja de entrada y usá el enlace completo.",
  },
  link_expired: {
    title: "Enlace expirado",
    body: "Este enlace ya no es válido. Los enlaces de acceso expiran después de 1 hora. Podés pedir uno nuevo.",
  },
  already_confirmed: {
    title: "Cuenta ya confirmada",
    body: "Tu cuenta ya fue confirmada anteriormente. Podés iniciar sesión directamente.",
  },
  confirmation_failed: {
    title: "Error de confirmación",
    body: "No pudimos confirmar tu cuenta. Intentá de nuevo o contactanos si el problema persiste.",
  },
};

const DEFAULT_ERROR = {
  title: "Error de autenticación",
  body: "Ocurrió un error inesperado. Intentá de nuevo.",
};

interface AuthErrorPageProps {
  readonly searchParams: Promise<{ reason?: string }>;
}

type ErrorReason = keyof typeof ERROR_MESSAGES;
const KNOWN_REASONS = new Set(Object.keys(ERROR_MESSAGES));

export default async function AuthErrorPage({ searchParams }: AuthErrorPageProps) {
  const { reason } = await searchParams;
  const safeReason: ErrorReason | undefined =
    reason != null && KNOWN_REASONS.has(reason) ? (reason as ErrorReason) : undefined;
  const { title, body } = safeReason != null ? ERROR_MESSAGES[safeReason] : DEFAULT_ERROR;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-surface px-6 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface-elevated p-8 text-center shadow-sm">
        <p className="font-display text-3xl font-bold text-brand mb-1">Ambulante</p>
        <p className="text-xs font-medium uppercase tracking-widest text-muted mb-8">
          Tu mercado en movimiento
        </p>

        <div className="mb-6 flex justify-center">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-destructive/15 text-destructive text-2xl">
            ✕
          </span>
        </div>

        <h1 className="mb-3 text-lg font-semibold text-foreground">{title}</h1>
        <p className="mb-8 text-base leading-relaxed text-muted">{body}</p>

        <div className="flex flex-col gap-3">
          <Link
            href={ROUTES.auth.login}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-hover"
          >
            Ir a iniciar sesión
          </Link>
          <Link
            href={ROUTES.auth.forgotPassword}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-border/40 hover:text-foreground"
          >
            Pedir nuevo enlace de acceso
          </Link>
        </div>
      </div>
    </div>
  );
}
