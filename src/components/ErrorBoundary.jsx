import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[300px] p-8 flex flex-col items-center justify-center text-center bg-rose-50 border border-rose-200 rounded-3xl m-4 space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-xl">
            !
          </div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Something went wrong loading this component
          </h3>
          <p className="text-xs text-slate-600 max-w-md font-mono">
            {this.state.error?.toString()}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full bg-[#FF5364] text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#E13D4E] transition-colors cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
