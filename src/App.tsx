import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MapPin, Clock, Star, ShoppingCart, X, Plus, Minus, 
  ChefHat, Flame, Leaf, Award, Instagram, Facebook, Mail
} from 'lucide-react';

// Imágenes
const heroImage = 'https://image.qwenlm.ai/generated-images/c34ee0ef-c0c3-470b-9208-61ff5a44351a/_result.png';
const interiorImage = 'https://image.qwenlm.ai/generated-images/6bb9f326-edc2-4f59-a9d5-7ababd2c51a3/_result.png';

const pizzaImages: Record<string, string> = {
  margherita: 'https://image.qwenlm.ai/generated-images/403879fc-454e-449a-b2bd-8e4826f94a6b/_result.png',
  pepperoni: 'https://image.qwenlm.ai/generated-images/384d3d93-92cb-4e14-aa0a-6f154ffa0ced/_result.png',
  quattro: 'https://image.qwenlm.ai/generated-images/05445665-e45c-426a-b42c-e002d7a5b2f7/_result.png',
  vegetariana: 'https://image.qwenlm.ai/generated-images/07e9e836-3c12-4f7e-8073-4bd79c81ad31/_result.png',
};

interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  ingredients: string[];
}

interface CartItem extends Pizza {
  quantity: number;
}

const pizzas: Pizza[] = [
  {
    id: 1,
    name: 'Margherita',
    description: 'La clásica pizza napolitana con salsa de tomate San Marzano, mozzarella di bufala fresca y albahaca.',
    price: 12.50,
    image: pizzaImages.margherita,
    badge: 'Clásica',
    ingredients: ['Tomate San Marzano', 'Mozzarella di Bufala', 'Albahaca fresca', 'Aceite de oliva virgen extra'],
  },
  {
    id: 2,
    name: 'Pepperoni',
    description: 'Generosas capas de pepperoni artesanal sobre mozzarella fundida y nuestra salsa secreta de tomate.',
    price: 14.00,
    image: pizzaImages.pepperoni,
    badge: 'Popular',
    ingredients: ['Salsa de tomate', 'Mozzarella', 'Pepperoni artesanal', 'Orégano'],
  },
  {
    id: 3,
    name: 'Quattro Formaggi',
    description: 'Una explosión de sabores con cuatro quesos italianos premium: gorgonzola, mozzarella, parmesano y fontina.',
    price: 15.50,
    image: pizzaImages.quattro,
    badge: 'Premium',
    ingredients: ['Gorgonzola', 'Mozzarella', 'Parmesano', 'Fontina', 'Nueces'],
  },
  {
    id: 4,
    name: 'Vegetariana',
    description: 'Colorida y fresca, con pimientos, champiñones, aceitunas, cebolla y alcachofas sobre base de tomate.',
    price: 13.50,
    image: pizzaImages.vegetariana,
    badge: 'Veggie',
    ingredients: ['Pimientos', 'Champiñones', 'Aceitunas', 'Cebolla', 'Alcachofas'],
  },
  {
    id: 5,
    name: 'Diavola',
    description: 'Para los amantes del picante: salami picante, chile fresco y mozzarella sobre salsa de tomate.',
    price: 14.50,
    image: pizzaImages.pepperoni,
    badge: 'Picante 🌶️',
    ingredients: ['Salami picante', 'Chile fresco', 'Mozzarella', 'Salsa de tomate'],
  },
  {
    id: 6,
    name: 'Prosciutto e Funghi',
    description: 'Jamón de Parma curado y champiñones frescos sobre una base cremosa de mozzarella.',
    price: 15.00,
    image: pizzaImages.margherita,
    ingredients: ['Jamón de Parma', 'Champiñones', 'Mozzarella', 'Salsa de tomate'],
  },
];

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const addToCart = (pizza: Pizza) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === pizza.id);
      if (existing) {
        return prev.map(item => 
          item.id === pizza.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...pizza, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null as any;
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(Boolean);
    });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-900/95 backdrop-blur-sm shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🍕</span>
              <span className="text-xl font-bold text-white tracking-wide">Pizza Napoletana</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {[
                { id: 'inicio', label: 'Inicio' },
                { id: 'menu', label: 'Menú' },
                { id: 'nosotros', label: 'Nosotros' },
                { id: 'contacto', label: 'Contacto' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id 
                      ? 'text-amber-400' 
                      : 'text-stone-300 hover:text-amber-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-full font-medium transition-all hover:scale-105 flex items-center gap-2"
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline">Pedido</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Pizza artesanal" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/80" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-amber-500/20 border border-amber-500/40 text-amber-300 px-4 py-1 rounded-full text-sm font-medium mb-6">
              🏆 La mejor pizza de la ciudad
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Auténtica Pizza
              <span className="block text-amber-400">Napoletana</span>
            </h1>
            <p className="text-xl text-stone-300 mb-8 max-w-2xl mx-auto">
              Masa madre fermentada 48 horas, ingredientes importados de Italia 
              y horneada en nuestro horno de leña a 450°C.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollTo('menu')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-lg shadow-amber-500/30"
              >
                Ver Menú 🍕
              </button>
              <button
                onClick={() => scrollTo('contacto')}
                className="border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-105"
              >
                Reservar Mesa
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-16 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: <Flame className="text-orange-400" size={32} />, title: 'Horno de Leña', desc: '450°C de puro sabor' },
            { icon: <ChefHat className="text-amber-400" size={32} />, title: 'Chef Italiano', desc: 'Recetas de Nápoles' },
            { icon: <Leaf className="text-green-400" size={32} />, title: 'Ingredientes Frescos', desc: 'Importados de Italia' },
            { icon: <Award className="text-yellow-400" size={32} />, title: 'Premiados', desc: 'Mejor pizza 2024' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-800 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{feature.title}</h3>
              <p className="text-stone-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-600 font-medium text-sm uppercase tracking-wider">Nuestro Menú</span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mt-2 mb-4">
              Pizzas Artesanales
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto text-lg">
              Cada pizza es preparada con amor y dedicación, usando masa madre fermentada 
              durante 48 horas y los mejores ingredientes italianos.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pizzas.map((pizza, i) => (
              <motion.div
                key={pizza.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {pizza.badge && (
                    <span className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      {pizza.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-stone-800">{pizza.name}</h3>
                    <span className="text-2xl font-bold text-amber-600">${pizza.price.toFixed(2)}</span>
                  </div>
                  
                  <p className="text-stone-600 text-sm mb-4">{pizza.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {pizza.ingredients.map((ing, j) => (
                      <span key={j} className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-full">
                        {ing}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => addToCart(pizza)}
                    className="w-full bg-stone-800 hover:bg-amber-600 text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02]"
                  >
                    <ShoppingCart size={16} />
                    Agregar al pedido
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-600 font-medium text-sm uppercase tracking-wider">Nuestra Historia</span>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mt-2 mb-6">
                Tradición Italiana desde 1985
              </h2>
              <p className="text-stone-600 text-lg mb-4">
                Pizza Napoletana nació del sueño de la familia Rossi de traer los sabores 
                auténticos de Nápoles a nuestra ciudad. El abuelo Giuseppe, maestro pizzero 
                de tercera generación, trajo consigo las recetas familiares y la pasión por 
                la pizza perfecta.
              </p>
              <p className="text-stone-600 text-lg mb-6">
                Hoy, más de 35 años después, seguimos fieles a la tradición: masa madre 
                fermentada lentamente, tomates San Marzano del Vesubio, mozzarella di bufala 
                fresca y un horno de leña que alcanza los 450°C.
              </p>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-amber-50 rounded-xl">
                  <div className="text-3xl font-bold text-amber-600">38+</div>
                  <div className="text-stone-600 text-sm">Años</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-xl">
                  <div className="text-3xl font-bold text-amber-600">50K+</div>
                  <div className="text-stone-600 text-sm">Pizzas</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-xl">
                  <div className="text-3xl font-bold text-amber-600">4.9</div>
                  <div className="text-stone-600 text-sm">⭐ Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={interiorImage} 
                  alt="Interior del restaurante" 
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-amber-500 text-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-2">
                  <Star className="fill-white" size={20} />
                  <Star className="fill-white" size={20} />
                  <Star className="fill-white" size={20} />
                  <Star className="fill-white" size={20} />
                  <Star className="fill-white" size={20} />
                </div>
                <p className="text-sm mt-2 font-medium">"La mejor pizza que he probado fuera de Italia"</p>
                <p className="text-xs mt-1 opacity-80">— Marco Bianchi, Crítico Gastronómico</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-stone-800 mb-4">Lo que dicen nuestros clientes</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'María García', text: 'La Margherita es simplemente perfecta. La masa es ligera y los ingredientes son de primera calidad. ¡Volvemos cada semana!', rating: 5 },
              { name: 'Carlos López', text: 'El ambiente es increíble, te transporta a Italia. La Quattro Formaggi es mi favorita, una explosión de sabores.', rating: 5 },
              { name: 'Ana Martínez', text: 'Pedimos para llevar y llegó caliente y perfecta. La Diavola tiene el nivel justo de picante. ¡Recomendadísimo!', rating: 5 },
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white p-6 rounded-2xl shadow-md"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="fill-amber-400 text-amber-400" size={18} />
                  ))}
                </div>
                <p className="text-stone-600 mb-4 italic">"{review.text}"</p>
                <p className="font-bold text-stone-800">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-400 font-medium text-sm uppercase tracking-wider">Visítanos</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">¿Dónde Encontrarnos?</h2>
            <p className="text-stone-400 max-w-2xl mx-auto text-lg">
              Te esperamos con los brazos abiertos y una pizza caliente.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-stone-800 p-8 rounded-2xl text-center"
            >
              <MapPin className="mx-auto text-amber-400 mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Dirección</h3>
              <p className="text-stone-400">Calle Gran Vía 42</p>
              <p className="text-stone-400">28013 Madrid, España</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-stone-800 p-8 rounded-2xl text-center"
            >
              <Clock className="mx-auto text-amber-400 mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Horario</h3>
              <p className="text-stone-400">Lun - Jue: 12:00 - 23:00</p>
              <p className="text-stone-400">Vie - Dom: 12:00 - 00:00</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-stone-800 p-8 rounded-2xl text-center"
            >
              <Phone className="mx-auto text-amber-400 mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Contacto</h3>
              <p className="text-stone-400">+34 912 345 678</p>
              <p className="text-stone-400">info@pizzanapoletana.es</p>
            </motion.div>
          </div>

          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-stone-800 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-center mb-6">Reserva tu Mesa</h3>
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Nombre" 
                className="bg-stone-700 text-white px-4 py-3 rounded-xl border border-stone-600 focus:border-amber-500 focus:outline-none transition-colors"
              />
              <input 
                type="tel" 
                placeholder="Teléfono" 
                className="bg-stone-700 text-white px-4 py-3 rounded-xl border border-stone-600 focus:border-amber-500 focus:outline-none transition-colors"
              />
              <input 
                type="date" 
                className="bg-stone-700 text-white px-4 py-3 rounded-xl border border-stone-600 focus:border-amber-500 focus:outline-none transition-colors"
              />
              <select className="bg-stone-700 text-white px-4 py-3 rounded-xl border border-stone-600 focus:border-amber-500 focus:outline-none transition-colors">
                <option value="">Personas</option>
                <option value="2">2 personas</option>
                <option value="3">3 personas</option>
                <option value="4">4 personas</option>
                <option value="5">5 personas</option>
                <option value="6">6+ personas</option>
              </select>
              <textarea 
                placeholder="Comentarios adicionales..." 
                className="sm:col-span-2 bg-stone-700 text-white px-4 py-3 rounded-xl border border-stone-600 focus:border-amber-500 focus:outline-none transition-colors resize-none h-24"
              />
              <button 
                type="submit"
                className="sm:col-span-2 bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-xl font-bold text-lg transition-all hover:scale-[1.02]"
              >
                Confirmar Reserva 🍕
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🍕</span>
                <span className="text-xl font-bold text-white">Pizza Napoletana</span>
              </div>
              <p className="text-sm">
                Auténtica pizza italiana hecha con amor y tradición desde 1985.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Menú</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-400 transition-colors">Pizzas Clásicas</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Pizzas Especiales</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Bebidas</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Postres</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Términos de Uso</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Aviso Legal</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-stone-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-stone-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-stone-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors">
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-8 text-center text-sm">
            <p>© 2024 Pizza Napoletana. Todos los derechos reservados. Hecho con ❤️ y 🍕</p>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b flex items-center justify-between">
                <h2 className="text-2xl font-bold text-stone-800">Tu Pedido 🛒</h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="text-6xl mb-4 block">🍕</span>
                    <p className="text-stone-500 text-lg">Tu carrito está vacío</p>
                    <p className="text-stone-400 text-sm mt-2">¡Agrega una pizza deliciosa!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center gap-4 bg-stone-50 p-4 rounded-xl">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold text-stone-800">{item.name}</h4>
                          <p className="text-amber-600 font-medium">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 flex items-center justify-center transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-bold w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-400 hover:text-red-600 transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t bg-stone-50">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-stone-600 font-medium">Total:</span>
                    <span className="text-2xl font-bold text-stone-800">${totalPrice.toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02]">
                    Realizar Pedido 🚀
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
