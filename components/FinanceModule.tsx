"use client";

import { useState } from "react";
import {
  Box,
  Heading,
  Button,
  Text,
  Select,
  FormControl,
  TextInput,
  Textarea,
  Label,
} from "@primer/react";
import { PlusIcon, PencilIcon, TrashIcon } from "@primer/octicons-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog } from "@primer/react";
import styled from "styled-components";
import type {
  Transaction,
  Category,
  TransactionWithCategory,
  FinanceSummary,
} from "@/types";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const Card = styled(Box)`
  background: var(--color-canvas-default);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-2);
  padding: var(--space-3);
  margin-bottom: var(--space-3);
  box-shadow: var(--shadow-sm);
  max-width: 100%;
  overflow: hidden;
`;

const SummaryBox = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: var(--space-2);
  margin-bottom: var(--space-3);
  padding: var(--space-3);
  background: var(--color-canvas-subtle);
  border-radius: var(--radius-2);
  overflow: hidden;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryItem = styled.div`
  text-align: center;
`;

const SummaryLabel = styled(Text)`
  font-size: 12px;
  color: var(--color-fg-muted);
  display: block;
  margin-bottom: 4px;
`;

const SummaryValue = styled(Text)<{ $type?: "credit" | "debit" | "balance" }>`
  font-size: 18px;
  font-weight: 600;
  color: ${(props) => {
    if (props.$type === "credit") return "var(--color-success-fg)";
    if (props.$type === "debit") return "var(--color-danger-fg)";
    return "var(--color-fg-default)";
  }};
  word-break: break-word;

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const TransactionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  max-width: 100%;
  overflow: hidden;
`;

const TransactionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2);
  border-radius: var(--radius-1);
  border: 1px solid var(--color-border-muted);
  transition: background 0.15s ease;
  max-width: 100%;
  overflow: hidden;

  &:hover {
    background: var(--color-canvas-subtle);
  }
`;

const TransactionInfo = styled.div`
  flex: 1;
  min-width: 0;
  overflow: hidden;
`;

const TransactionAmount = styled(Text)<{ $type: "credit" | "debit" }>`
  font-weight: 600;
  font-size: 16px;
  color: ${(props) =>
    props.$type === "credit"
      ? "var(--color-success-fg)"
      : "var(--color-danger-fg)"};
`;

const transactionSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  category_id: z.string().optional(),
  amount: z.string().min(1, "Valor é obrigatório"),
  type: z.enum(["credit", "debit"]),
  date: z.string().min(1, "Data é obrigatória"),
  note: z.string().optional(),
});

type TransactionFormData = z.infer<typeof transactionSchema>;

interface FinanceModuleProps {
  transactions: TransactionWithCategory[];
  categories: Category[];
  summary: FinanceSummary;
  onAdd: (
    data: Omit<Transaction, "id" | "user_id" | "created_at" | "updated_at">
  ) => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
  currentDate: string;
}

export function FinanceModule({
  transactions,
  categories,
  summary,
  onAdd,
  onEdit,
  onDelete,
  currentDate,
}: FinanceModuleProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: "debit",
      date: currentDate,
    },
  });

  const handleFormSubmit = async (data: TransactionFormData) => {
    const transactionData = {
      title: data.title,
      category_id: data.category_id || null,
      amount: parseFloat(data.amount),
      type: data.type,
      date: data.date,
      note: data.note || null,
    };

    await onAdd(transactionData);
    setIsModalOpen(false);
    reset();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <Card>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 3,
        }}
      >
        <Heading sx={{ fontSize: 3 }}>Financeiro</Heading>
        <Button size="small" onClick={() => setIsModalOpen(true)}>
          <PlusIcon />
        </Button>
      </Box>

      <SummaryBox>
        <SummaryItem>
          <SummaryLabel>Receitas</SummaryLabel>
          <SummaryValue $type="credit">
            {formatCurrency(summary.totalCredit)}
          </SummaryValue>
        </SummaryItem>
        <SummaryItem>
          <SummaryLabel>Despesas</SummaryLabel>
          <SummaryValue $type="debit">
            {formatCurrency(summary.totalDebit)}
          </SummaryValue>
        </SummaryItem>
        <SummaryItem>
          <SummaryLabel>Saldo</SummaryLabel>
          <SummaryValue $type="balance">
            {formatCurrency(summary.balance)}
          </SummaryValue>
        </SummaryItem>
      </SummaryBox>

      {transactions.length === 0 ? (
        <Text sx={{ textAlign: "center", padding: 4, color: "fg.muted" }}>
          Nenhuma transação neste mês
        </Text>
      ) : (
        <TransactionList>
          {transactions.map((transaction) => (
            <TransactionRow key={transaction.id}>
              <TransactionInfo>
                <Text fontWeight="semibold">{transaction.title}</Text>
                {transaction.category && (
                  <Text fontSize={1} color="fg.muted">
                    {transaction.category.description}
                  </Text>
                )}
                <Text fontSize={0} color="fg.subtle">
                  {format(new Date(transaction.date), "d 'de' MMMM", {
                    locale: ptBR,
                  })}
                </Text>
              </TransactionInfo>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <TransactionAmount $type={transaction.type}>
                  {transaction.type === "credit" ? "+" : "-"}
                  {formatCurrency(Number(transaction.amount))}
                </TransactionAmount>
                <Button
                  size="small"
                  variant="invisible"
                  onClick={() => onDelete(transaction)}
                  aria-label="Delete transaction"
                >
                  <TrashIcon size={14} />
                </Button>
              </Box>
            </TransactionRow>
          ))}
        </TransactionList>
      )}

      <Dialog
        isOpen={isModalOpen}
        onDismiss={() => setIsModalOpen(false)}
        aria-labelledby="finance-dialog"
      >
        <Dialog.Header>Nova Transação</Dialog.Header>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <Box padding={3}>
            <FormControl required>
              <FormControl.Label>Título</FormControl.Label>
              <TextInput
                {...register("title")}
                block
                placeholder="Ex: Compras do mercado"
              />
              {errors.title && (
                <FormControl.Validation variant="error">
                  {errors.title.message}
                </FormControl.Validation>
              )}
            </FormControl>

            <FormControl sx={{ marginTop: 3 }}>
              <FormControl.Label>Categoria</FormControl.Label>
              <Select {...register("category_id")} block>
                <Select.Option value="">Selecione uma categoria</Select.Option>
                {categories.map((cat) => (
                  <Select.Option key={cat.id} value={cat.id}>
                    {cat.description}
                  </Select.Option>
                ))}
              </Select>
            </FormControl>

            <FormControl required sx={{ marginTop: 3 }}>
              <FormControl.Label>Valor</FormControl.Label>
              <TextInput
                {...register("amount")}
                block
                type="number"
                step="0.01"
                placeholder="0.00"
              />
              {errors.amount && (
                <FormControl.Validation variant="error">
                  {errors.amount.message}
                </FormControl.Validation>
              )}
            </FormControl>

            <FormControl required sx={{ marginTop: 3 }}>
              <FormControl.Label>Tipo</FormControl.Label>
              <Box sx={{ display: "flex", gap: 3 }}>
                <label
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <input {...register("type")} type="radio" value="debit" />
                  <span>Despesa</span>
                </label>
                <label
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <input {...register("type")} type="radio" value="credit" />
                  <span>Receita</span>
                </label>
              </Box>
            </FormControl>

            <FormControl required sx={{ marginTop: 3 }}>
              <FormControl.Label>Data</FormControl.Label>
              <TextInput {...register("date")} block type="date" />
              {errors.date && (
                <FormControl.Validation variant="error">
                  {errors.date.message}
                </FormControl.Validation>
              )}
            </FormControl>

            <FormControl sx={{ marginTop: 3 }}>
              <FormControl.Label>Notas</FormControl.Label>
              <Textarea
                {...register("note")}
                block
                rows={3}
                placeholder="Observações adicionais..."
              />
            </FormControl>
          </Box>

          <Box
            padding={3}
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              borderTop: "1px solid",
              borderColor: "border.default",
            }}
          >
            <Button type="button" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? "Salvando..." : "Salvar"}
            </Button>
          </Box>
        </form>
      </Dialog>
    </Card>
  );
}
