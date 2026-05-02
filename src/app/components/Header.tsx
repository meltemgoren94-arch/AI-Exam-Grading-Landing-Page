import { Button } from "./Button";

interface HeaderProps {
  onTryClick: () => void;
}

export function Header({ onTryClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/papirus-logo.svg" alt="Papirus AI" className="h-10 w-auto" />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
            Özellikler
          </a>
          <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
            Nasıl Çalışır
          </a>
          <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
            Fiyatlandırma
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">
            Giriş Yapın
          </Button>
          <Button variant="primary" size="sm" onClick={onTryClick}>
            Ücretsiz Deneyin
          </Button>
        </div>
      </div>
    </header>
  );
}
