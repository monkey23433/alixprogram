create table profili (
  id uuid references auth.users primary key,
  nome text,
  ruolo text check (ruolo in ('trainer', 'cliente')),
  email text
);

create table clienti (
  id uuid default gen_random_uuid() primary key,
  trainer_id uuid references profili(id),
  nome text,
  cognome text,
  email text
);

create table programmi (
  id uuid default gen_random_uuid() primary key,
  cliente_id uuid references clienti(id),
  trainer_id uuid references profili(id),
  nome text,
  data_inizio date default current_date
);

create table giorni (
  id uuid default gen_random_uuid() primary key,
  programma_id uuid references programmi(id),
  giorno text check (giorno in ('LUN','MAR','MER','GIO','VEN','SAB','DOM')),
  ordine int
);

create table riscaldamenti (
  id uuid default gen_random_uuid() primary key,
  giorno_id uuid references giorni(id),
  descrizione text
);

create table sezioni (
  id uuid default gen_random_uuid() primary key,
  giorno_id uuid references giorni(id),
  tipo text check (tipo in ('power_strength','workout')),
  formato text,
  ordine int
);

create table esercizi (
  id uuid default gen_random_uuid() primary key,
  sezione_id uuid references sezioni(id),
  nome text,
  serie int,
  ripetizioni text,
  percentuale text,
  pausa text,
  note_esercizio text,
  note_alice text,
  note_cliente text,
  video_url text,
  ordine int
);

create table allenamenti (
  id uuid default gen_random_uuid() primary key,
  giorno_id uuid references giorni(id),
  cliente_id uuid references clienti(id),
  data date default current_date,
  tempo_totale text,
  note_cliente text
);

create table log_esercizi (
  id uuid default gen_random_uuid() primary key,
  allenamento_id uuid references allenamenti(id),
  esercizio_id uuid references esercizi(id),
  peso_kg float,
  reps_effettive text,
  massimale boolean default false,
  note text
);
