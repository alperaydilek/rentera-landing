export interface Reference {
  id: number;
  name: string;
  company: string;
  comment: string;
  logo: string;
}

export const references: Reference[] = [
  {
    id: 1,
    name: "Villa Paradise",
    company: "Ahmet Yılmaz",
    comment: "Modern tasarım ve kullanıcı dostu arayüz ile müşteri deneyimi %40 arttı.",
    logo: "🏖️"
  },
  {
    id: 2,
    name: "Blue Coast Rentals",
    company: "Ayşe Kaya",
    comment: "Takvim entegrasyonu ile rezervasyon yönetimi tamamen otomatikleşti.",
    logo: "🌊"
  },
  {
    id: 3,
    name: "Mountain View",
    company: "Mehmet Demir",
    comment: "SEO optimizasyonu ile arama sonuçlarında üst sıralara çıktık.",
    logo: "⛰️"
  },
  {
    id: 4,
    name: "City Center Apartments",
    company: "Fatma Özkan",
    comment: "Kimlik bildirim sistemi ile yasal süreçler otomatikleşti.",
    logo: "🏢"
  },
  {
    id: 5,
    name: "Seaside Villas",
    company: "Ali Çelik",
    comment: "Özelleştirilebilir tema ile markamıza uygun site oluşturduk.",
    logo: "🏡"
  },
  {
    id: 6,
    name: "Luxury Rentals",
    company: "Zeynep Arslan",
    comment: "7/24 destek ile her sorunumuza anında çözüm buluyoruz.",
    logo: "✨"
  }
];
