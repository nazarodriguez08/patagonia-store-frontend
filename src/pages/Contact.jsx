import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup'

const ContactSchema = Yup.object({
  nombre: Yup.string()
    .required('El nombre es obligatorio.')
    .min(2, 'El nombre debe tener al menos 2 caracteres.'),
  apellido: Yup.string()
    .required('El apellido es obligatorio.')
    .min(2, 'El apellido debe tener al menos 2 caracteres.'),
  email: Yup.string()
    .required('El email es obligatorio.')
    .email('Ingresa un email válido.'),
  asunto: Yup.string()
    .required('El asunto es obligatorio.')
    .min(5, 'El asunto debe tener al menos 5 caracteres.'),
})

function Contact() {
  return (
    <section>
      <h2>Contacto</h2>
      <p>Ponte en contacto con nuestro equipo de atención al cliente.</p>

      <Formik
        initialValues={{ nombre: '', apellido: '', email: '', asunto: '' }}
        validationSchema={ContactSchema}
        onSubmit={(values, { setSubmitting, setStatus, resetForm }) => {
          setTimeout(() => {
            setStatus({
              success:
                '¡Gracias! Tu mensaje fue enviado correctamente. Te responderemos a la brevedad.',
            })
            setSubmitting(false)
            resetForm()
          }, 400)
        }}
      >
        {({ isSubmitting, status }) => (
          <Form>
            {status?.success && (
              <p className="contact-success">{status.success}</p>
            )}

            <div>
              <label htmlFor="nombre">Nombre</label>
              <Field id="nombre" name="nombre" type="text" />
              <ErrorMessage name="nombre" component="div" />
            </div>

            <div>
              <label htmlFor="apellido">Apellido</label>
              <Field id="apellido" name="apellido" type="text" />
              <ErrorMessage name="apellido" component="div" />
            </div>

            <div>
              <label htmlFor="email">Email</label>
              <Field id="email" name="email" type="email" />
              <ErrorMessage name="email" component="div" />
            </div>

            <div>
              <label htmlFor="asunto">Asunto</label>
              <Field id="asunto" name="asunto" as="textarea" rows="5" />
              <ErrorMessage name="asunto" component="div" />
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
            </button>
          </Form>
        )}
      </Formik>
    </section>
  )
}

export default Contact
