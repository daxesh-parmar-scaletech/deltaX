import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Users, ShoppingBag, DollarSign, Star } from 'lucide-react';

export const ProductsBoard = () => {
  const products = [
    {
      name: 'Signature Course',
      purpose: 'Core expertise transformation',
      audience: 'Motivated learners in your niche',
      price: '$497-1,497',
      value: 'Proven framework, community access',
    },
    {
      name: 'Done-With-You Program',
      purpose: 'Implementation guidance',
      audience: 'Hands-on learners',
      price: '$2,500-5,000',
      value: 'Personal guidance, faster results',
    },
    {
      name: 'Lead Magnet Series',
      purpose: 'Audience building',
      audience: 'Cold prospects',
      price: 'Free',
      value: 'Trust building, list growth',
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/20 to-transparent pointer-events-none" />

          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary" />
              {product.name}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">{product.purpose}</p>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{product.audience}</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{product.price}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{product.value}</span>
              </div>
            </div>

            {/* <Button variant="outline" className="w-full mt-4 hover:bg-primary hover:text-primary-foreground transition-colors">
                            View Details
                        </Button> */}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
