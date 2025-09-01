import capaLogoUrl from '@assets/image_1756723641177.png';

export default function CAPALogo() {
  return (
    <div className="flex items-center">
      <img 
        src={capaLogoUrl} 
        alt="CAPA - Centro de Astropartículas y Física de Altas Energías - Universidad Zaragoza" 
        className="h-16 w-auto object-contain"
        data-testid="img-capa-logo"
      />
    </div>
  );
}
