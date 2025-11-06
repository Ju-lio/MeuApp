"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  Button,
  TextInput,
  Textarea,
  FormControl,
  Checkbox,
  Box,
} from "@primer/react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Item } from "@/types";

const itemSchema = z.object({
  title: z
    .string()
    .min(1, "Título é obrigatório")
    .max(200, "Título muito longo"),
  content: z.string().optional(),
  is_public: z.boolean().optional(),
});

type ItemFormData = z.infer<typeof itemSchema>;

interface ItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ItemFormData) => void;
  item?: Item | null;
  moduleKey: string;
  allowPublic?: boolean;
}

export function ItemModal({
  isOpen,
  onClose,
  onSave,
  item,
  moduleKey,
  allowPublic,
}: ItemModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      title: item?.title || "",
      content: item?.content || "",
      is_public: item?.is_public || false,
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: item?.title || "",
        content: item?.content || "",
        is_public: item?.is_public || false,
      });
    }
  }, [isOpen, item, reset]);

  const handleFormSubmit = async (data: ItemFormData) => {
    await onSave(data);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog
      isOpen={isOpen}
      onDismiss={handleClose}
      aria-labelledby="item-dialog-title"
    >
      <Dialog.Header id="item-dialog-title">
        {item ? "Editar item" : "Novo item"}
      </Dialog.Header>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <Box padding={3}>
          <FormControl required>
            <FormControl.Label>Título</FormControl.Label>
            <TextInput
              {...register("title")}
              block
              placeholder="Digite um título curto"
              autoFocus
            />
            {errors.title && (
              <FormControl.Validation variant="error">
                {errors.title.message}
              </FormControl.Validation>
            )}
          </FormControl>

          <FormControl sx={{ marginTop: 3 }}>
            <FormControl.Label>Descrição</FormControl.Label>
            <Textarea
              {...register("content")}
              block
              placeholder="Descreva os detalhes..."
              rows={6}
            />
            {errors.content && (
              <FormControl.Validation variant="error">
                {errors.content.message}
              </FormControl.Validation>
            )}
          </FormControl>

          {allowPublic && moduleKey === "thoughts" && (
            <FormControl sx={{ marginTop: 3 }}>
              <Controller
                name="is_public"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <Checkbox
                    checked={value}
                    onChange={(e) => onChange(e.target.checked)}
                  >
                    Tornar público (visível para outros usuários)
                  </Checkbox>
                )}
              />
            </FormControl>
          )}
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
          <Button type="button" onClick={handleClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Salvando..." : "Salvar"}
          </Button>
        </Box>
      </form>
    </Dialog>
  );
}
