import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { money, unitPrice, type Product } from '@/data/catalog';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { openWhatsAppPiece } from '@/components/boutique/commerce-dialogs';
import { setPhotos } from '@/data/set-editorial';
import type { SetKind } from '@/lib/set-range';

export function SetGallery({ kind, products = [] }: { kind?: SetKind; products?: Product[] }) {
  const [filter, setFilter] = useState<SetKind | 'all'>('all');
  const [selected, setSelected] = useState<typeof setPhotos[number] | null>(null);
  const list = setPhotos.filter(p => kind ? p.kind === kind : filter === 'all' || p.kind === filter);
  return <div className="set-gallery">
    {!kind && <div className="set-tabs" aria-label="Types d’ensembles">{([['all', 'Tous les ensembles'], ['bagues', 'Ensembles de bagues'], ['bracelets', 'Ensembles de bracelets']] as const).map(([key, label]) => <Button key={key} variant="tool" className={filter === key ? 'active' : ''} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</Button>)}</div>}
    <p className="set-gallery-notice">{products.length ? 'Les ensembles · Livraison gratuite · Paiement à la livraison' : 'Les ensembles en images · Prix et disponibilité à confirmer sur WhatsApp.'}</p>
    <div className="set-photo-grid">{list.map((photo, i) => {
      const product = products.find(p => p.id === `ensemble-${photo.kind}-${photo.id}`);
      const image = <><img src={photo.image} alt={`Ensemble de ${photo.kind} — ${photo.name}`} width={720} height={720} loading="lazy"/><span className="set-photo-zoom">{product ? <ArrowUpRight size={18}/> : <Plus size={18}/>}</span></>;
      return <article key={photo.id} className="set-photo-item">
        {product ? <Button variant="tool" className="set-photo-trigger" asChild><Link to="/produit/$id" params={{ id: product.id }} aria-label={`Voir ${photo.name}`}>{image}</Link></Button> : <Button variant="tool" className="set-photo-trigger" aria-label={`Voir ${photo.name}`} onClick={() => setSelected(photo)}>{image}</Button>}
        <div className="set-photo-caption"><div><span className="eyebrow text-primary">LIQUIDATION · ENSEMBLE DE {photo.kind.toUpperCase()}</span><h3>{photo.name}</h3></div><span className="set-photo-number">{product ? money(unitPrice(product)) : String(i + 1).padStart(2, '0')}</span></div>
      </article>;
    })}</div>
    <Dialog open={Boolean(selected)} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="boutique-dialog set-image-dialog">{selected && <><img src={selected.image} alt={selected.name}/><div className="set-image-info"><DialogTitle>{selected.name}</DialogTitle><DialogDescription>Ensemble de {selected.kind}. Prix, dimensions et disponibilité à confirmer avant commande.</DialogDescription><Button variant="couture" onClick={() => openWhatsAppPiece(`cet ensemble de ${selected.kind} : ${selected.name} (photo : ${selected.image})`)}>DEMANDER SUR WHATSAPP <ArrowUpRight size={15}/></Button></div></>}</DialogContent></Dialog>
  </div>;
}