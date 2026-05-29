CREATE TABLE public.admission_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  course TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admission_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit admission request"
ON public.admission_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 2 AND 100
  AND char_length(phone) BETWEEN 7 AND 20
  AND char_length(course) BETWEEN 2 AND 100
  AND (email IS NULL OR char_length(email) <= 255)
  AND (message IS NULL OR char_length(message) <= 1000)
);

CREATE POLICY "Admins view admission requests"
ON public.admission_requests FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update admission requests"
ON public.admission_requests FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins delete admission requests"
ON public.admission_requests FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));