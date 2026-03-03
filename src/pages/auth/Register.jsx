import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { registerUser } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';

export default function Register() {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      displayName: '',
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    setServerError('');

    const result = await registerUser(data.email, data.password, data.displayName);

    if (!result.success) {
      setServerError(result.error || 'Ocurrió un error al registrarse');
      return;
    }


    setUser(result.user);
    navigate('/tasks');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="card max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Crear cuenta</h1>
        <p className="text-gray-600 mb-6">Regístrate para comenzar a gestionar tus tareas.</p>

        {serverError ? (
          <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-800 text-sm">
            {serverError}
          </div>
        ) : null}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre completo
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Ej: Juan Pérez"
              {...register('displayName', {
                required: 'El nombre completo es obligatorio',
                minLength: {
                  value: 3,
                  message: 'El nombre debe tener al menos 3 caracteres'
                }
              })}
            />
            {errors.displayName ? (
              <p className="text-sm text-red-600 mt-1">{errors.displayName.message}</p>
            ) : null}
          </div>

          {}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="ejemplo@correo.com"
              {...register('email', {
                required: 'El email es obligatorio',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'El formato del email no es válido'
                }
              })}
            />
            {errors.email ? (
              <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
            ) : null}
          </div>

          {}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              className="input-field"
              placeholder="Mínimo 6 caracteres"
              {...register('password', {
                required: 'La contraseña es obligatoria',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres'
                }
              })}
            />
            {errors.password ? (
              <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
            ) : null}
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creando cuenta...' : 'Registrarme'}
          </button>
        </form>

        <p className="text-sm text-gray-700 mt-4">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-blue-700 font-medium hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}