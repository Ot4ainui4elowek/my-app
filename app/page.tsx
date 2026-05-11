"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import {
  PageWrapper,
  Card,
  Title,
  Subtitle,
  Tag,
  FieldGroup,
  Label,
  Input,
  ErrorMsg,
  Button,
  Divider,
} from "@/lib/ui";
import styled from "styled-components";

/* ---------- Schema ---------- */

const schema = yup.object({
  user_name: yup
    .string()
    .min(3, "Минимум 3 символа")
    .max(32, "Максимум 32 символа")
    .required("Обязательное поле"),
  email: yup
    .string()
    .email("Некорректный email")
    .required("Обязательное поле"),
  age: yup
    .number()
    .typeError("Введите число")
    .positive("Возраст должен быть положительным")
    .integer("Только целое число")
    .min(13, "Минимальный возраст — 13 лет")
    .max(120, "Некорректный возраст")
    .required("Обязательное поле"),
  password: yup
    .string()
    .min(8, "Минимум 8 символов")
    .required("Обязательное поле"),
  confirm_password: yup
    .string()
    .oneOf([yup.ref("password")], "Пароли не совпадают")
    .required("Обязательное поле"),
});

type FormData = yup.InferType<typeof schema>;

/* ---------- Styled extras ---------- */

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`;

const FootNote = styled.p`
  text-align: center;
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 20px;
  letter-spacing: 0.05em;
`;

/* ---------- Component ---------- */

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (_data: FormData) => {
    // simulate brief async (e.g. API call)
    await new Promise((r) => setTimeout(r, 500));
    router.push("/posts");
  };

  return (
    <PageWrapper>
      <Card>
        <Tag>Лабораторная работа №6</Tag>
        <Title>Регистрация</Title>
        <Subtitle>Создайте аккаунт для продолжения</Subtitle>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Label htmlFor="user_name">Имя пользователя</Label>
            <Input
              id="user_name"
              placeholder="bogdan_dev"
              $error={!!errors.user_name}
              {...register("user_name")}
            />
            {errors.user_name && (
              <ErrorMsg role="alert">{errors.user_name.message}</ErrorMsg>
            )}
          </FieldGroup>

          <TwoCol>
            <FieldGroup>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                $error={!!errors.email}
                {...register("email")}
              />
              {errors.email && (
                <ErrorMsg role="alert">{errors.email.message}</ErrorMsg>
              )}
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="age">Возраст</Label>
              <Input
                id="age"
                type="number"
                placeholder="21"
                $error={!!errors.age}
                {...register("age")}
              />
              {errors.age && (
                <ErrorMsg role="alert">{errors.age.message}</ErrorMsg>
              )}
            </FieldGroup>
          </TwoCol>

          <Divider />

          <FieldGroup>
            <Label htmlFor="password">Пароль</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              $error={!!errors.password}
              {...register("password")}
            />
            {errors.password && (
              <ErrorMsg role="alert">{errors.password.message}</ErrorMsg>
            )}
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="confirm_password">Подтверждение пароля</Label>
            <Input
              id="confirm_password"
              type="password"
              placeholder="••••••••"
              $error={!!errors.confirm_password}
              {...register("confirm_password")}
            />
            {errors.confirm_password && (
              <ErrorMsg role="alert">
                {errors.confirm_password.message}
              </ErrorMsg>
            )}
          </FieldGroup>

          <Button type="submit" $loading={isSubmitting} disabled={isSubmitting}>
            {isSubmitting ? "Отправка..." : "Зарегистрироваться →"}
          </Button>
        </form>

        <FootNote>После регистрации вы будете перенаправлены на /posts</FootNote>
      </Card>
    </PageWrapper>
  );
}
