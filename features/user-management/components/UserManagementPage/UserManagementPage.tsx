import { UserTable } from "@/features/user-management/components/UserTable";
import { SuspendConfirmDialog } from "@/features/user-management/components/SuspendConfirmDialog";
import { UserFiltersBar } from "@/features/user-management/components/UserFiltersBar";
import type { UserManagementPageProps } from "./UserManagementPage.types";

export function UserManagementPage({
  users,
  isLoading,
  errorMessage,
  pendingUserId,
  roleFilter,
  statusFilter,
  searchQuery,
  suspendDialogEmail,
  suspendReason,
  isSuspendPending,
  suspendErrorMessage,
  onRoleChange,
  onStatusChange,
  onSearchChange,
  onSuspendRequest,
  onSuspendConfirm,
  onSuspendCancel,
  onSuspendReasonChange,
  onReactivate,
  onView,
  currentPage,
  hasNextPage,
  onPageChange,
}: UserManagementPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Gestión de usuarios</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Suspendé o reactivá cuentas de clientes y tiendas.
        </p>
      </div>

      <UserFiltersBar
        roleFilter={roleFilter}
        statusFilter={statusFilter}
        searchQuery={searchQuery}
        onRoleChange={onRoleChange}
        onStatusChange={onStatusChange}
        onSearchChange={onSearchChange}
      />

      {errorMessage !== null && (
        <div
          role="alert"
          className="rounded-lg border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {errorMessage}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {["sk-0", "sk-1", "sk-2", "sk-3", "sk-4"].map((key) => (
            <div key={key} className="h-14 animate-pulse rounded-lg bg-surface" />
          ))}
        </div>
      ) : (
        <UserTable
          users={users}
          pendingUserId={pendingUserId}
          onSuspend={onSuspendRequest}
          onReactivate={onReactivate}
          onView={onView}
        />
      )}

      <nav
        aria-label="Paginación"
        className="flex items-center justify-between border-t border-border pt-4"
      >
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
        >
          Anterior
        </button>
        <span className="text-sm text-muted-foreground">Página {currentPage}</span>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
        >
          Siguiente
        </button>
      </nav>

      <SuspendConfirmDialog
        isOpen={suspendDialogEmail !== null}
        userEmail={suspendDialogEmail ?? ""}
        reason={suspendReason}
        isPending={isSuspendPending}
        errorMessage={suspendErrorMessage}
        onReasonChange={onSuspendReasonChange}
        onConfirm={onSuspendConfirm}
        onCancel={onSuspendCancel}
      />
    </div>
  );
}
