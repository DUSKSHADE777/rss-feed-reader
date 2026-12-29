

CREATE TABLE public.read_feeds (
	id int4 GENERATED ALWAYS AS IDENTITY( INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START 1 CACHE 1 NO CYCLE) NOT NULL,
	user_id int4 NOT NULL,
	link text NOT NULL,
	CONSTRAINT read_feeds_pkey PRIMARY KEY (id),
	CONSTRAINT read_feeds_user_id_link_key UNIQUE (user_id, link),
	CONSTRAINT read_feeds_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);

CREATE TABLE public.feed_groups (
	id int4 GENERATED ALWAYS AS IDENTITY( INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START 1 CACHE 1 NO CYCLE) NOT NULL,
	user_id int4 NOT NULL,
	url text NOT NULL,
	sourcename text NOT NULL,
	pinned bool DEFAULT false NULL,
	CONSTRAINT feed_groups_pkey PRIMARY KEY (id),
	CONSTRAINT feed_groups_user_id_url_key UNIQUE (user_id, url),
	CONSTRAINT feed_groups_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);

CREATE TABLE public.saved_feeds (
	id int4 GENERATED ALWAYS AS IDENTITY( INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START 1 CACHE 1 NO CYCLE) NOT NULL,
	user_id int4 NOT NULL,
	title text NOT NULL,
	link text NOT NULL,
	published_at timestamptz NULL,
	author text NULL,
	guid text NULL,
	description text NULL,
	source_name text NOT NULL,
	category_name text NULL,
	image_src text NULL,
	image_alt text NULL,
	saved_at timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT saved_feeds_pkey PRIMARY KEY (id),
	CONSTRAINT saved_feeds_user_id_link_key UNIQUE (user_id, link),
	CONSTRAINT saved_feeds_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);
CREATE TABLE public.users (
	id int4 GENERATED ALWAYS AS IDENTITY( INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START 1 CACHE 1 NO CYCLE) NOT NULL,
	email varchar(255) NOT NULL,
	password_hash varchar(255) NOT NULL,
	last_visit_at timestamptz NULL,
	CONSTRAINT users_email_key UNIQUE (email),
	CONSTRAINT users_pkey PRIMARY KEY (id)
);