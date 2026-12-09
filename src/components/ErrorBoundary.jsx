import { Component } from 'react'

// atrapa errores de render para que la app no se quede en blanco
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Error en la interfaz:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto max-w-md py-20 text-center">
          <p className="text-5xl">😵</p>
          <h1 className="mt-4 text-2xl font-semibold">Algo se rompió</h1>
          <p className="mt-2 text-slate-500">Tuvimos un problema mostrando esta página.</p>
          <button onClick={() => location.assign('/')} className="mt-6 rounded-xl bg-marca px-5 py-2.5 font-semibold text-white">
            Volver al inicio
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
