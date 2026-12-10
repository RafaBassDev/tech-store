import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

interface Product {
  id: number
  name: string
  description: string
  price: number
  icon: string
}

interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  {
    id: 1,
    name: 'Teclado',
    description: 'Teclado mecânico para produtividade.',
    price: 150,
    icon: '⌨️',
  },
  {
    id: 2,
    name: 'Mouse',
    description: 'Mouse ergonômico de alta precisão.',
    price: 80,
    icon: '🖱️',
  },
  {
    id: 3,
    name: 'Headset',
    description: 'Headset com áudio de alta qualidade.',
    price: 200,
    icon: '🎧',
  },
]

const currency = (value: number) =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

function App() {
  const [counter, setCounter] = useState(0)
  const [cart, setCart] = useState<CartItem[]>([])
  const [name, setName] = useState('')
  const [nameError, setNameError] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [feedbackType, setFeedbackType] =
    useState<'success' | 'error'>('success')

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  function addProduct(product: Product) {
    setCart((previousCart) => {
      const exists = previousCart.find(
        (item) => item.id === product.id
      )

      if (exists) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...previousCart,
        { ...product, quantity: 1 },
      ]
    })

    setFeedbackType('success')
    setFeedback(`${product.name} adicionado ao carrinho.`)
  }

  function removeProduct(id: number) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )

    setFeedbackType('success')
    setFeedback('Carrinho atualizado.')
  }

  function clearCart() {
    setCart([])
    setFeedbackType('success')
    setFeedback('Carrinho limpo.')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim()) {
      setNameError(true)
      setFeedbackType('error')
      setFeedback('Informe seu nome para continuar.')
      return
    }

    if (cart.length === 0) {
      setFeedbackType('error')
      setFeedback('Adicione produtos ao carrinho.')
      return
    }

    setNameError(false)
    setFeedbackType('success')
    setFeedback(
      `Pedido realizado com sucesso, ${name.trim()}!`
    )

    setCart([])
    setName('')
  }

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <span className="logo">tech.store</span>
          <span className="header-label">
            ENTREGÁVEL 03 / REACT
          </span>
        </div>
      </header>

      <main className="container">

        <section className="intro">
          <span className="eyebrow">
            FRONT-END DEVELOPMENT
          </span>

          <h1>Interatividade e estados.</h1>

          <p>
            Aplicação prática de useState, imutabilidade,
            eventos e validação de formulários em React.
          </p>
        </section>

        <section className="counter-card">
          <div>
            <span className="eyebrow">EXERCÍCIO 01</span>
            <h2>Contador interativo</h2>
            <p>Gerenciamento de estado com useState.</p>
          </div>

          <div className="counter-controls">
            <button
              type="button"
              onClick={() => setCounter((value) => value - 1)}
              aria-label="Diminuir contador"
            >
              −
            </button>

            <strong className="counter-value">
              {counter}
            </strong>

            <button
              type="button"
              onClick={() => setCounter((value) => value + 1)}
              aria-label="Aumentar contador"
            >
              +
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => setCounter(0)}
            >
              Zerar
            </button>
          </div>
        </section>

        <section className="store-section">

          <div className="products-section">
            <span className="eyebrow">EXERCÍCIO 02</span>
            <h2>Produtos disponíveis</h2>

            <div className="products-grid">
              {products.map((product) => (
                <article
                  className="product-card"
                  key={product.id}
                >
                  <div className="product-icon">
                    {product.icon}
                  </div>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <strong className="price">
                    {currency(product.price)}
                  </strong>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => addProduct(product)}
                  >
                    Adicionar ao carrinho
                  </button>
                </article>
              ))}
            </div>
          </div>

          <aside className="cart-card">
            <span className="eyebrow">SEU PEDIDO</span>

            <h2>
              Carrinho
              <span className="cart-badge">
                {totalItems}
              </span>
            </h2>

            {cart.length === 0 ? (
              <div className="empty-cart">
                Seu carrinho está vazio.
              </div>
            ) : (
              <div className="cart-items">
                {cart.map((item) => (
                  <div
                    className="cart-item"
                    key={item.id}
                  >
                    <div>
                      <strong>{item.name}</strong>
                      <p>
                        {currency(
                          item.price * item.quantity
                        )}
                      </p>
                    </div>

                    <div className="quantity-controls">
                      <button
                        type="button"
                        onClick={() =>
                          removeProduct(item.id)
                        }
                        aria-label={`Remover ${item.name}`}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => addProduct(item)}
                        aria-label={`Adicionar ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="cart-total">
              <span>Total do pedido</span>
              <strong>{currency(total)}</strong>
            </div>

            <form
              className="checkout-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <label htmlFor="customer-name">
                Nome do cliente
              </label>

              <input
                id="customer-name"
                type="text"
                placeholder="Digite seu nome"
                value={name}
                aria-invalid={nameError}
                aria-describedby={
                  nameError ? 'name-error' : undefined
                }
                className={nameError ? 'input-error' : ''}
                onChange={(event) => {
                  setName(event.target.value)
                  setNameError(false)
                  setFeedback('')
                }}
              />

              {nameError && (
                <small
                  id="name-error"
                  className="error-text"
                >
                  O nome é obrigatório.
                </small>
              )}

              <button
                type="submit"
                className="primary-button"
              >
                Finalizar pedido
              </button>
            </form>

            <button
              type="button"
              className="secondary-button clear-button"
              onClick={clearCart}
              disabled={cart.length === 0}
            >
              Limpar carrinho
            </button>

            {feedback && (
              <div
                role={feedbackType === 'error' ? 'alert' : 'status'}
                className={`feedback ${feedbackType}`}
              >
                {feedback}
              </div>
            )}
          </aside>

        </section>
      </main>

      <footer className="footer">
        Rafael Santos · ADS · CEUMA · 2026
      </footer>
    </>
  )
}

export default App
