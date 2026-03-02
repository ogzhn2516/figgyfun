export type ExploreProduct = {
  id: string;
  name: string;
  price: string;
  series: string;
  rating: string;
  reviews: string;
  image: string;
  imageAlt: string;
  gradient: string;
  salePrice?: string;
  saleLabel?: string;
};

export const exploreProducts: ExploreProduct[] = [
  {
    id: "stellar-sam",
    name: "Stellar Sam",
    price: "$24.99",
    series: "Space Explorer Series",
    rating: "4.8",
    reviews: "124 reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAE6yY4ImrS4ctZXchc9XYls-_DYe2DfJhJbPW7Qq2xBc9unZzElcvB9VpZenJnzNKRER1bmk_HbuFjGtleL2GdKI8-pcC7dFvk2ZbvlbWhofDzEbMMKBXEtti7ykb8GO75do1KqWsvTgBqZ6HnqCrWxmGG0Ek0BoJLpU7ZTAKoyZWIC_d86BuKYUef1s8XN20uTawOCkBILdHaFaGhnjpGeSmM9WLEFkojJqcRZu2xIcxlMncKBpYS3TnTGwmjQba3FS2sZlbebQop",
    imageAlt: "Space Explorer Funko Style Toy",
    gradient: "from-primary/10 to-accent-turquoise/20",
  },
  {
    id: "botti-the-buddy",
    name: "Botti the Buddy",
    price: "$19.99",
    salePrice: "$29.99",
    saleLabel: "SALE",
    series: "Cute Mech Series",
    rating: "5.0",
    reviews: "89 reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAKJOghl8P7reYkHaWQxCP0E0ebMTMAis9M02UWN5tXgwmspcThhuNxvXYtI6YU1pb6tsNI_5fBxuCbTADTLbzyydOuaTsRpb2Wj_vFXoATB7nwy_HGdpkePMDu0ocmOoRpacu1JmkRlB3Qo5SHcnqMrsQcFLQ6KbbFr2cD_FKppnqlg_0tWm86NobYcNKeSxyucOwSV_vovxG8UzscSalxg9rWvCzB6NOKabQ3hj8z_AbicrA0ZCMPSI2YD42njl6YfzlaFVP8Ezjp",
    imageAlt: "Pink Robot Chibi Toy",
    gradient: "from-accent-pink/10 to-primary/20",
  },
  {
    id: "dax-the-dragon",
    name: "Dax the Dragon",
    price: "$32.00",
    series: "Mythical Creatures",
    rating: "4.2",
    reviews: "56 reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDyMPLaOQwR8NUvguMm-ZFHIofUyyPKySm8VTnlsH7eXx8oEGUGmKWIWgzSyYR1-d8Nj7A1GtIJ0GnURr2KRMqf-EdayLYeViN05geTanIseHEzG5uT7vdsoPDFT9zO0j5VezDwc8Xr1gIUhCH4ZsHf7qK5hI8osjxVKPu4yco1gAKt3YUcpHNptZ2JHNtC4JFHIOB3qcQbBBQ9ldLI1onL4j8tDvTrwhZOdiJApyuWIElk6MX5Gy6VmRpXxrIMQXW7OlfD6fgHqE6F",
    imageAlt: "Dragon Fantasy Toy",
    gradient: "from-accent-turquoise/10 to-accent-pink/20",
  },
  {
    id: "commander-c",
    name: "Commander C",
    price: "$28.50",
    series: "Urban Heroes Series",
    rating: "4.9",
    reviews: "210 reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLa_3eT6gsG7GEj0kgAql5R6i9wxCvZ8kxY-e1oKh7POVjKQrPtT16mPkB6Ilfa9_uVEVwYTVFHP13hSm-iThQDyMaojOzoOxhEIo8h1qGInNzD7gVmUXtyCTP0nW7c3gdJ2adnmX0oyOgWfj6FoEFfpJDsueqL9FsgtNMpBRI-fUhy_8wZ2Uru7bLj8rELFsiYjmyk9JxVF-BoiHW5ofIU2g5NDd1UccfoQuDMwGhITywnR3IRhkpbuZnaS4LCy56Ej8EGIHIESQ",
    imageAlt: "Action Hero Figurine",
    gradient: "from-slate-200 to-primary/10",
  },
  {
    id: "sparkle-spark",
    name: "Sparkle Spark",
    price: "$15.00",
    series: "Rainbow Collection",
    rating: "4.7",
    reviews: "342 reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDvcwkiCUrMlc89mudiT-NdAHJNOMX_ZhULwB19_EMDPe5KzAOqgc4zGZEcvzkeEwDK_2Yyn8NcLumsFf5MQwSamD9tTKm7ItHaAX5yNjP37nBMmHENPgOGMUYdekHYjz6czpKO2bJvZpnVt9nGjNG0mSyD19v95NaPetLjiw3SX9V8dnaPrPqqybZ_5do8lInQ-AsUMbbyc15B9RN-YXiy15qcE1QHGgid4kROpkU6ueCoCyLaNp7WxxE5Zf66Wfpn5vHYvTKCgvAO",
    imageAlt: "Unicorn Chibi Toy",
    gradient: "from-accent-pink/10 to-accent-turquoise/10",
  },
  {
    id: "glow-boo",
    name: "Glow Boo",
    price: "$45.00",
    series: "Night Light Edition",
    rating: "4.5",
    reviews: "18 reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCOuQFXJ8SzkEpfYm1rK-Ww5xY_U9N2vECfFDjdZ_arlMfKimLTOnSQaeQSD36GntxIP6eTLd--Vzg0Kd7NajY-cq5-9iWoRbuUZmY6C-eF-FDeuIlNvb_V0gY04bb4mK9ssDp_ttkpuImmLNEydue04dg4N70pVJBEkzGZZtcU7dl_CFYm6yqavTGHKiAObSjhWZvs5ka7wNYxFZokK4upaEuevhhuO3G2uFBJsQrDUzEu-Ot-dHJGnnH-qPSNh9OA0L6O17Q-v2HJ",
    imageAlt: "Ghostly Collectible",
    gradient: "from-primary/5 to-slate-200",
  },
];

