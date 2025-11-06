"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Box, Spinner } from "@primer/react";
import { useAuth } from "@/lib/auth-context";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { DatePicker } from "@/components/DatePicker";
import { ModuleCard } from "@/components/ModuleCard";
import { FinanceModule } from "@/components/FinanceModule";
import { ItemModal } from "@/components/ItemModal";
import {
  useModulesDefinitions,
  useUserModules,
  useItems,
  useCreateItem,
  useUpdateItem,
  useDeleteItem,
  useCategories,
  useTransactions,
  useCreateTransaction,
  useDeleteTransaction,
  calculateFinanceSummary,
} from "@/lib/queries";
import { toDateString, getCurrentDate } from "@/lib/date";
import styled from "styled-components";
import type { Item, ModuleDefinition } from "@/types";

const Main = styled.main<{ $sidebarOpen: boolean }>`
  margin-left: 0;
  padding: var(--space-4);
  min-height: calc(100vh - 60px);
  background: var(--color-canvas-subtle);
  max-width: 100vw;
  overflow-x: hidden;
  width: 100%;

  @media (min-width: 769px) {
    margin-left: 260px;
    max-width: calc(100vw - 260px);
  }
`;

const DashboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border-muted);
  max-width: 100%;
`;

const ModulesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  max-width: 100%;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    moduleKey: string;
    item: Item | null;
  }>({ isOpen: false, moduleKey: "", item: null });

  const dateString = toDateString(selectedDate);

  // Queries
  const { data: modulesDefinitions = [], isLoading: modulesLoading } =
    useModulesDefinitions();
  const { data: userModules = [] } = useUserModules(user?.id);
  const { data: categories = [] } = useCategories();

  // Mutations
  const createItemMutation = useCreateItem();
  const updateItemMutation = useUpdateItem();
  const deleteItemMutation = useDeleteItem();
  const createTransactionMutation = useCreateTransaction();
  const deleteTransactionMutation = useDeleteTransaction();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Spinner size="large" />
      </Box>
    );
  }

  // Filter visible modules
  const visibleModules = modulesDefinitions
    .filter((module) => {
      const userModule = userModules.find((um) => um.module_key === module.key);
      return userModule?.visible !== false;
    })
    .sort((a, b) => {
      const posA =
        userModules.find((um) => um.module_key === a.key)?.position ?? 99;
      const posB =
        userModules.find((um) => um.module_key === b.key)?.position ?? 99;
      return posA - posB;
    });

  const handleAddItem = (moduleKey: string) => {
    setModalState({ isOpen: true, moduleKey, item: null });
  };

  const handleEditItem = (item: Item) => {
    setModalState({ isOpen: true, moduleKey: item.module_key, item });
  };

  const handleDeleteItem = async (item: Item) => {
    if (confirm("Tem certeza que deseja excluir este item?")) {
      await deleteItemMutation.mutateAsync(item.id);
    }
  };

  const handleToggleComplete = async (item: Item) => {
    await updateItemMutation.mutateAsync({
      id: item.id,
      completed: !item.completed,
    });
  };

  const handleSaveItem = async (data: {
    title: string;
    content?: string;
    is_public?: boolean;
  }) => {
    if (modalState.item) {
      // Update existing item
      await updateItemMutation.mutateAsync({
        id: modalState.item.id,
        ...data,
      });
    } else {
      // Create new item
      await createItemMutation.mutateAsync({
        user_id: user.id,
        module_key: modalState.moduleKey,
        title: data.title,
        content: data.content || null,
        date: dateString,
        is_public: data.is_public || false,
      });
    }
    setModalState({ isOpen: false, moduleKey: "", item: null });
  };

  const handleSaveTransaction = async (data: any) => {
    await createTransactionMutation.mutateAsync({
      user_id: user.id,
      ...data,
    });
  };

  const handleDeleteTransaction = async (transaction: any) => {
    if (confirm("Tem certeza que deseja excluir esta transação?")) {
      await deleteTransactionMutation.mutateAsync(transaction.id);
    }
  };

  return (
    <>
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <Main $sidebarOpen={sidebarOpen}>
        <DashboardHeader>
          <DatePicker
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
        </DashboardHeader>

        <ModulesGrid>
          {visibleModules
            .filter((module) => module.key !== "finance")
            .map((module) => (
              <ModuleCardWrapper
                key={module.key}
                module={module}
                userId={user.id}
                dateString={dateString}
                onAddClick={() => handleAddItem(module.key)}
                onEditClick={handleEditItem}
                onDeleteClick={handleDeleteItem}
                onToggleComplete={handleToggleComplete}
              />
            ))}
        </ModulesGrid>

        {visibleModules.some((m) => m.key === "finance") && (
          <FinanceModuleWrapper
            userId={user.id}
            dateString={dateString}
            categories={categories}
            onAdd={handleSaveTransaction}
            onEdit={() => {}}
            onDelete={handleDeleteTransaction}
          />
        )}
      </Main>

      <ItemModal
        isOpen={modalState.isOpen}
        onClose={() =>
          setModalState({ isOpen: false, moduleKey: "", item: null })
        }
        onSave={handleSaveItem}
        item={modalState.item}
        moduleKey={modalState.moduleKey}
        allowPublic={modalState.moduleKey === "thoughts"}
      />
    </>
  );
}

// Wrapper components to handle data fetching
function ModuleCardWrapper({
  module,
  userId,
  dateString,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onToggleComplete,
}: {
  module: ModuleDefinition;
  userId: string;
  dateString: string;
  onAddClick: () => void;
  onEditClick: (item: Item) => void;
  onDeleteClick: (item: Item) => void;
  onToggleComplete: (item: Item) => void;
}) {
  const { data: items = [] } = useItems(userId, module.key, dateString);

  return (
    <ModuleCard
      module={module}
      items={items}
      onAddClick={onAddClick}
      onEditClick={onEditClick}
      onDeleteClick={onDeleteClick}
      onToggleComplete={module.key === "tasks" ? onToggleComplete : undefined}
    />
  );
}

function FinanceModuleWrapper({
  userId,
  dateString,
  categories,
  onAdd,
  onEdit,
  onDelete,
}: {
  userId: string;
  dateString: string;
  categories: any[];
  onAdd: (data: any) => void;
  onEdit: (transaction: any) => void;
  onDelete: (transaction: any) => void;
}) {
  const { data: transactions = [] } = useTransactions(userId, dateString);
  const summary = calculateFinanceSummary(transactions);

  return (
    <FinanceModule
      transactions={transactions}
      categories={categories}
      summary={summary}
      onAdd={onAdd}
      onEdit={onEdit}
      onDelete={onDelete}
      currentDate={dateString}
    />
  );
}
