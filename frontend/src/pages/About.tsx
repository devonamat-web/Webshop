import Layout from '../components/Layout'

export default function About() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
        <p className="text-gray-500 text-lg mb-10">
          We're a small team passionate about bringing quality products to people who care about the things they use every day.
        </p>

        <div className="grid gap-8">
          {[
            { title: 'Our Mission', body: 'To make it easy for anyone to find well-made, fairly priced products without the noise of a big marketplace.' },
            { title: 'Our Story', body: 'Founded in 2024, we started as a side project and grew into a fully-fledged shop by listening to what our customers actually needed.' },
            { title: 'Our Promise', body: 'Every product we list is one we\'d buy ourselves. We\'re selective, honest about what we sell, and stand behind every order.' },
          ].map(item => (
            <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h2>
              <p className="text-gray-500">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}
