-- Este script cria um usuário de teste no Supabase Auth
-- IMPORTANTE: Execute este script no SQL Editor do Supabase Dashboard
-- ou use a página de registro da aplicação

-- Nota: Não é possível criar usuários diretamente via SQL no auth.users
-- Você deve usar uma das seguintes opções:

-- OPÇÃO 1: Use a página de registro da aplicação (/auth/sign-up)
-- OPÇÃO 2: Use o Supabase Dashboard > Authentication > Users > Add User
-- OPÇÃO 3: Use a API do Supabase:

-- Exemplo de usuário de teste:
-- Email: demo@example.com
-- Senha: Demo123456!

-- Para criar via SQL (apenas para desenvolvimento), você pode usar:
-- Mas isso requer privilégios de service_role

-- INSERT INTO auth.users (
--   instance_id,
--   id,
--   aud,
--   role,
--   email,
--   encrypted_password,
--   email_confirmed_at,
--   created_at,
--   updated_at,
--   raw_app_meta_data,
--   raw_user_meta_data,
--   is_super_admin,
--   confirmation_token
-- ) VALUES (
--   '00000000-0000-0000-0000-000000000000',
--   gen_random_uuid(),
--   'authenticated',
--   'authenticated',
--   'demo@example.com',
--   crypt('Demo123456!', gen_salt('bf')),
--   now(),
--   now(),
--   now(),
--   '{"provider":"email","providers":["email"]}',
--   '{}',
--   false,
--   ''
-- );

-- RECOMENDAÇÃO: Use a página de registro da aplicação para criar usuários
