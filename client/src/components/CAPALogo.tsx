export default function CAPALogo() {
  return (
    <div className="flex items-center space-x-3">
      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center relative">
        <div className="w-6 h-6 bg-accent rounded-full absolute -top-1 -right-1"></div>
        <span className="text-white font-bold text-lg">C</span>
      </div>
      <div>
        <h1 className="text-lg font-bold text-sidebar-foreground">CAPA</h1>
        <p className="text-sm text-muted-foreground">Universidad de Zaragoza</p>
      </div>
    </div>
  );
}
