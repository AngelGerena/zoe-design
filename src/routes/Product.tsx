import { useParams } from 'react-router-dom'

export default function Product() {
  const { slug } = useParams()
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">{slug}</h1>
        <p className="muted">Product detail scaffold — gallery, size picker and checkout land here.</p>
      </div>
    </section>
  )
}
