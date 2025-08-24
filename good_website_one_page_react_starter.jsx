import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Check, Rocket, Sparkles, Shield, Zap, Star, Menu, X, ArrowRight } from "lucide-react";

// Simple nav state without external libs
function useToggle(initial = false) {
  const [open, setOpen] = React.useState(initial);
  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);
  return { open, toggle, close };
}

const features = [
  { icon: <Rocket className="w-6 h-6"/>, title: "Fast Setup", desc: "Drop-in, single-file component. Brand it and ship." },
  { icon: <Shield className="w-6 h-6"/>, title: "Best Practices", desc: "Accessible, responsive, and SEO-friendly structure." },
  { icon: <Zap className="w-6 h-6"/>, title: "Snappy UI", desc: "Smooth micro-animations with Framer Motion by default." },
  { icon: <Sparkles className="w-6 h-6"/>, title: "Modern Aesthetic", desc: "Dark-friendly palette, soft shadows, and rounded corners." },
];

const tiers = [
  {
    name: "Starter",
    price: "Free",
    tagline: "Perfect for quick MVPs",
    features: ["Hero + Features + CTA", "Email capture", "Responsive layout"],
    cta: "Get Starter",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    tagline: "Everything to launch",
    features: ["Pricing + FAQ + Testimonials", "Animated sections", "Priority support"],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Business",
    price: "$99",
    tagline: "For serious teams",
    features: ["Sections as components", "Pre-wired forms", "Custom themes"],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const testimonials = [
  { name: "Aarav Kumar", role: "Founder, FluxOps", quote: "Clean, classy, and deploy-ready. I rebranded and shipped in an hour.", stars: 5 },
  { name: "Neha Sharma", role: "Creator", quote: "Animations feel premium without being flashy. Love the defaults.", stars: 5 },
  { name: "Dev Patel", role: "Engineer", quote: "The layout scales nicely from mobile to ultrawide. Great starter.", stars: 5 },
];

const starRow = (n:number) => new Array(n).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-current"/>);

export default function GoodWebsiteStarter() {
  const nav = useToggle(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-2xl bg-primary/10 grid place-content-center shadow-sm">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <span className="font-bold text-xl tracking-tight">YourBrand</span>
              <Badge variant="secondary" className="ml-2">Beta</Badge>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-sm">
              <a href="#features" className="hover:text-primary transition">Features</a>
              <a href="#pricing" className="hover:text-primary transition">Pricing</a>
              <a href="#faq" className="hover:text-primary transition">FAQ</a>
              <a href="#contact" className="hover:text-primary transition">Contact</a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost">Login</Button>
              <Button className="gap-1">Get Started <ArrowRight className="w-4 h-4"/></Button>
            </div>

            <button onClick={nav.toggle} className="md:hidden p-2 rounded-xl border">
              {nav.open ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}
            </button>
          </div>
        </div>
        {nav.open && (
          <div className="md:hidden border-t bg-background/90">
            <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-2">
              <a onClick={nav.close} href="#features" className="py-2">Features</a>
              <a onClick={nav.close} href="#pricing" className="py-2">Pricing</a>
              <a onClick={nav.close} href="#faq" className="py-2">FAQ</a>
              <a onClick={nav.close} href="#contact" className="py-2">Contact</a>
              <div className="flex gap-2 pt-2">
                <Button variant="ghost" className="flex-1">Login</Button>
                <Button className="flex-1">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]">
          <div className="absolute -top-24 right-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl"></div>
          <div className="absolute -bottom-16 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl"></div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <Badge className="w-fit" variant="outline">New</Badge>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Build a <span className="text-primary">good website</span> in minutes.
              </h1>
              <p className="text-muted-foreground text-lg max-w-prose">
                This one-page React starter ships with modern UI, smooth animations, and reusable sections. Tweak the brand tokens and launch.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="gap-2">Create My Site <ArrowRight className="w-4 h-4"/></Button>
                <Button size="lg" variant="secondary">Live Demo</Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1"><Check className="w-4 h-4"/> No setup friction</div>
                <div className="flex items-center gap-1"><Check className="w-4 h-4"/> Fully responsive</div>
                <div className="flex items-center gap-1"><Check className="w-4 h-4"/> Accessible</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="rounded-2xl shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Sparkles className="w-5 h-5"/> Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video rounded-xl border grid place-content-center text-center p-6">
                    <p className="text-sm text-muted-foreground">
                      Replace this with your product screenshot, hero illustration, or a short demo clip.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything you need</h2>
            <p className="text-muted-foreground mt-3">Copy the sections you want. Delete the rest.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="h-10 w-10 rounded-2xl bg-primary/10 grid place-content-center mb-2">{f.icon}</div>
                    <CardTitle className="text-lg">{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Loved by builders</h2>
            <p className="text-muted-foreground mt-3">What early users are saying</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-1 text-primary">{starRow(t.stars)}</div>
                  <p className="text-sm leading-relaxed">“{t.quote}”</p>
                  <div className="text-xs text-muted-foreground">— {t.name}, {t.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Simple pricing</h2>
            <p className="text-muted-foreground mt-3">Start free. Upgrade when you’re ready.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((t, i) => (
              <Card key={i} className={`relative ${t.highlighted ? "ring-2 ring-primary" : ""}`}>
                {t.highlighted && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2" variant="default">Popular</Badge>
                )}
                <CardHeader>
                  <CardTitle className="text-xl flex items-baseline justify-between">
                    <span>{t.name}</span>
                    <span className="font-extrabold">{t.price}</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{t.tagline}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    {t.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2"><Check className="w-4 h-4 text-primary"/>{f}</li>
                    ))}
                  </ul>
                  <Button className="w-full">{t.cta}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-muted/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Frequently asked questions</h2>
            <p className="text-muted-foreground mt-3">Quick answers for a fast launch</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {q:"How do I brand this?", a:"Search for 'YourBrand' and replace text + tweak Tailwind colors. Swap the logo in the top-left."},
              {q:"Is this production-ready?", a:"It’s a solid starter. Add analytics, SEO tags, and connect your form handler before launch."},
              {q:"Can I use it commercially?", a:"Yes. Treat it like a boilerplate for your product/site."},
              {q:"What stack does it expect?", a:"Any React + Tailwind setup. shadcn/ui and lucide-react are already referenced."},
            ].map((item, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-2xl">Stay in the loop</CardTitle>
                </CardHeader>
                <p className="text-sm text-muted-foreground mb-4">Get launch updates and early access perks.</p>
                <div className="flex gap-2">
                  <Input placeholder="you@example.com"/>
                  <Button>Notify me</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-3">We’ll never spam. Unsubscribe anytime.</p>
              </div>
              <div className="p-8 bg-muted/50 border-t md:border-l md:border-t-0">
                <div className="h-full flex flex-col justify-center gap-3">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-primary"/> One-file component</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-primary"/> Keyboard & screen-reader friendly</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-primary"/> Easy to customize</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-xl bg-primary/10 grid place-content-center"><Sparkles className="h-4 w-4 text-primary"/></div>
              <span>© {new Date().getFullYear()} YourBrand. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-primary">Privacy</a>
              <a href="#" className="hover:text-primary">Terms</a>
              <a href="#" className="hover:text-primary">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
