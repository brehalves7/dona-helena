-- Trigger para criar perfil automaticamente quando um usuário se cadastra
-- Isso resolve problemas de RLS quando a confirmação de email está ativada

-- 1. Cria a função que será executada pelo trigger
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id, 
    new.raw_user_meta_data ->> 'full_name', 
    new.email,
    'client' -- Default role
  );
  return new;
end;
$$;

-- 2. Cria o trigger na tabela auth.users
-- Dropa se já existir para evitar duplicidade
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
