import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "./ui/button";
import { useCart } from "@/hooks/useCart";

type ProductType = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
};

export const ProductCard = ({
  id,
  title,
  price,
  image,
  description,
}: ProductType) => {
  const { addToCart, cartProduct } = useCart();

  const isInCart = cartProduct.some((item) => item.id === id);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addToCart({
      id,
      title,
      price,
      image,
      description,
      qty: 1,
    });
  };

  return (
    <div className="p-4">
      <Dialog>
        <DialogTrigger asChild>
          <Card className="cursor-pointer hover:shadow-md transition">
            <CardHeader>
              <CardContent>
                <img className="h-100 w-75 shadow" src={image} alt="" />
              </CardContent>

              <CardTitle className="mt-5">{title}</CardTitle>

              <CardDescription className="truncate mt-2">
                {description}
              </CardDescription>

              <CardContent className="text-end text-xl mt-4">
                <span className="font-semibold">PRICE </span>
                {price}
              </CardContent>
            </CardHeader>

            <div className="flex justify-end mr-5">
              {isInCart ? (
                <Button
                  className="w-50"
                  disabled
                  onClick={(e) => e.stopPropagation()}
                >
                  In Cart
                </Button>
              ) : (
                <Button className="w-50" onClick={handleAddToCart}>
                  Add Cart
                </Button>
              )}
            </div>
          </Card>
        </DialogTrigger>

        <DialogContent>
          <img className="w-60" src={image} alt="" />
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};
