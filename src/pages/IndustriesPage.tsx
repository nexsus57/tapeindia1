
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { INDUSTRIES_DETAILED } from '../constants';
import { useProducts } from '../context/ProductContext';
import AnimatedSection from '../components/AnimatedSection';

export default function IndustriesPage() {
  const { products } = useProducts();

  const productMap = useMemo(() => {
    return new Map(products.map(p => [p.id, p]));
  }, [products]);

  return (
    <>
      <Helmet>
        <title>Industries We Serve | Tape India</title>
        <meta name="description" content="Delivering specialized adhesive tape solutions for demanding industries like automotive, electronics, HVAC, packaging, and more. Find products engineered for your application." />
        <link rel="canonical" href="https://delightful-panda-036f75.netlify.app/industries" />
      </Helmet>
      <main className="bg-brand-gray py-16 md:py-24">
        <div className="container mx-auto px-5 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12 lg:mb-16">
              <h1 className="font-extrabold text-brand-blue-dark">
                Industries We Serve
              </h1>
              <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
                Delivering specialized adhesive tape solutions across a wide range of demanding industries. Find the right products engineered for your specific application.
              </p>
            </div>
          </AnimatedSection>
          
          <AnimatedSection className="delay-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {INDUSTRIES_DETAILED.map((industry) => (
                <article key={industry.id} className="bg-white rounded-xl shadow-md p-8 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 border border-slate-200/50">
                  <h2 className="text-brand-blue-dark mb-3 text-2xl">{industry.name}</h2>
                  <p className="text-slate-600 leading-relaxed mb-6 flex-grow">{industry.description}</p>

                  <div className="border-t border-slate-200 pt-6 mt-auto">
                    <h3 className="font-semibold text-brand-blue mb-4">Key Products:</h3>
                    <div className="flex flex-wrap gap-2">
                        {industry.products.slice(0, 8).map(productId => {
                            const product = productMap.get(productId);
                            return product ? (
                                <Link 
                                    key={productId}
                                    to={`/product/${product.id}`} 
                                    className="text-sm bg-slate-100 text-slate-700 font-medium px-3 py-1 rounded-full hover:bg-brand-accent hover:text-white transition-colors"
                                >
                                    {product.name}
                                </Link>
                            ) : null;
                        })}
                    </div>
                    {industry.products.length > 8 && (
                        <div className="mt-6 text-center">
                            <Link 
                                to={`/products?industry=${industry.id}`} 
                                className="inline-block bg-brand-accent text-white font-bold py-2 px-5 rounded-md hover:bg-brand-accent-dark transition-colors text-sm"
                            >
                                View All {industry.products.length} Products &rarr;
                            </Link>
                        </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </main>
    </>
  );
}