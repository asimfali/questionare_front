import { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import QuestionnairePage from './pages/QuestionnairePage'
import MyResponsesPage from './pages/MyResponsesPage'
import LoginPage from './pages/LoginPage'
import FormsListPage from './pages/FormsListPage'

function AppContent() {
  const { user, logout } = useAuth()
  const [page, setPage] = useState({ name: 'forms' })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setPage({ name: 'forms' })}
            className="font-bold text-gray-900 hover:text-blue-600">
            Тепломаш
          </button>
          <button onClick={() => setPage({ name: 'forms' })}
            className={`text-sm ${page.name === 'forms' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}>
            Опросные листы
          </button>
          {user && (
            <button onClick={() => setPage({ name: 'my' })}
              className={`text-sm ${page.name === 'my' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}>
              Мои листы
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-600">{user.email}</span>
              <button onClick={logout}
                className="text-sm text-gray-500 hover:text-gray-700">
                Выйти
              </button>
            </>
          ) : (
            <button onClick={() => setPage({ name: 'login' })}
              className="text-sm text-blue-600 hover:underline">
              Войти
            </button>
          )}
        </div>
      </nav>

      {page.name === 'forms' && (
        <FormsListPage onSelect={slug => setPage({ name: 'form', slug })} />
      )}
      {page.name === 'form' && (
        <QuestionnairePage
          slug={page.slug}
          onBack={() => setPage({ name: 'forms' })}
        />
      )}
      {page.name === 'my' && (
        <MyResponsesPage
          onOpen={(slug, id) => setPage({ name: 'form', slug, responseId: id })}
        />
      )}
      {page.name === 'login' && (
        <LoginPage onSuccess={() => setPage({ name: 'forms' })} />
      )}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}