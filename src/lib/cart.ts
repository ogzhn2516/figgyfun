import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const CART_COOKIE = "figgyfun_cart_session";

type CartItemInput = {
  productId: string;
  quantity: number;
  selectedOptions: Prisma.InputJsonValue;
  unitPrice: number;
};

type CartWithItems = Prisma.CartGetPayload<{
  include: {
    items: {
      include: {
        product: {
          include: { images: true };
        };
      };
    };
  };
}>;

function emptyCart(): CartWithItems {
  return {
    id: "ephemeral-cart",
    userId: null,
    sessionId: null,
    createdAt: new Date(0),
    items: [],
  };
}

async function getSessionIdentity(createSession: boolean) {
  const session = await getServerSession(authOptions);
  if (session?.user?.id) {
    return { userId: session.user.id, sessionId: null as string | null };
  }

  const cookieStore = await cookies();
  let sessionId = cookieStore.get(CART_COOKIE)?.value;
  if (!sessionId && createSession) {
    sessionId = randomUUID();
    try {
      cookieStore.set(CART_COOKIE, sessionId, { httpOnly: true, sameSite: "lax", path: "/" });
    } catch {
      sessionId = undefined;
    }
  }

  return { userId: null as string | null, sessionId };
}

export async function getOrCreateCart(options?: { createSession?: boolean }) {
  const createSession = options?.createSession ?? false;
  const { userId, sessionId } = await getSessionIdentity(createSession);

  if (!userId && !sessionId) {
    return emptyCart();
  }

  const existing = await prisma.cart.findFirst({
    where: userId ? { userId } : { sessionId: sessionId! },
    include: {
      items: {
        include: {
          product: {
            include: { images: true },
          },
        },
      },
    },
  });

  if (existing) {
    return existing;
  }

  if (!createSession && !userId) {
    return emptyCart();
  }

  return prisma.cart.create({
    data: {
      userId,
      sessionId,
    },
    include: {
      items: {
        include: {
          product: {
            include: { images: true },
          },
        },
      },
    },
  });
}

export async function addCartItem(input: CartItemInput) {
  const cart = await getOrCreateCart({ createSession: true });

  return prisma.cartItem.create({
    data: {
      cartId: cart.id,
      productId: input.productId,
      quantity: input.quantity,
      selectedOptions: input.selectedOptions,
      unitPrice: input.unitPrice,
    },
  });
}
