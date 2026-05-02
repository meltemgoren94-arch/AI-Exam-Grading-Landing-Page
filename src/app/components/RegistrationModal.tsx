import * as Dialog from "@radix-ui/react-dialog";
import { X, Mail } from "lucide-react";
import { Button } from "./Button";
import { Input } from "./Input";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface RegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RegistrationModal({ open, onOpenChange }: RegistrationModalProps) {
  const [mode, setMode] = useState<"choose" | "email">("choose");

  const handleGoogleSignIn = () => {
    console.log("Google Sign In clicked");
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email registration submitted");
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-2xl shadow-2xl p-8 w-full max-w-md z-50">
          <Dialog.Close className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary transition-colors">
            <X className="w-5 h-5" />
          </Dialog.Close>

          <AnimatePresence mode="wait">
            {mode === "choose" ? (
              <motion.div
                key="choose"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <Dialog.Title className="text-2xl text-foreground">
                    Ücretsiz Denemenizi Başlatın
                  </Dialog.Title>
                  <Dialog.Description className="text-muted-foreground">
                    Değerlendirme sürecini otomatikleştiren binlerce akademisyene katılın
                  </Dialog.Description>
                </div>

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    onClick={handleGoogleSignIn}
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google ile Devam Edin
                  </Button>

                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => setMode("email")}
                  >
                    <Mail className="w-5 h-5" />
                    E-posta ile Devam Edin
                  </Button>
                </div>

                <p className="text-xs text-center text-muted-foreground">
                  Kayıt olarak Kullanım Koşullarını ve Gizlilik Politikasını kabul etmiş olursunuz
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="email"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <Dialog.Title className="text-2xl text-foreground">
                    Hesabınızı Oluşturun
                  </Dialog.Title>
                  <Dialog.Description className="text-muted-foreground">
                    Başlamak için bilgilerinizi girin
                  </Dialog.Description>
                </div>

                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-foreground">Ad Soyad</label>
                    <Input type="text" placeholder="Prof. Dr. Ahmet Yılmaz" required />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-foreground">E-posta</label>
                    <Input type="email" placeholder="ahmet.yilmaz@universite.edu.tr" required />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-foreground">Şifre</label>
                    <Input type="password" placeholder="••••••••" required />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-foreground">Kurum</label>
                    <Input type="text" placeholder="Üniversite Adı" required />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Hesap Oluştur
                  </Button>
                </form>

                <button
                  onClick={() => setMode("choose")}
                  className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  ← Giriş seçeneklerine dön
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
