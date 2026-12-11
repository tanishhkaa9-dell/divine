import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';

export default function NotFound() {
  return (
    <PageHead title="This page is not on the shelf." lead="The link may be old. Head back home or browse the full range.">
      <div className="flex flex-wrap gap-3">
        <Link to="/" className="btn btn-saffron">Go home</Link>
        <Link to="/products" className="btn glass text-white">See all products</Link>
      </div>
    </PageHead>
  );
}
