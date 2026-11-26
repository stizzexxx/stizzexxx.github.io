import Container from '@/components/ui/Container';
import Navigation from '@/components/ui/Navigation';
import { contacts } from '@/data/contacts';
export default function Footer() {
  return (
    <footer className="border-t border-concrete py-12">
      <Container className="grid gap-10 md:grid-cols-3">
        <div><p className="font-bebas text-4xl">{contacts.brand}<sup className="text-sm text-street">®</sup></p><p className="mt-2 font-mono text-xs text-dust">BODY / PAINT / DETAILING</p></div>
        <div className="space-y-2 text-sm text-dust"><a className="block text-bone hover:text-street" href={contacts.phoneHref}>{contacts.phone}</a><a className="block hover:text-street" href={contacts.mapUrl} target="_blank" rel="noopener noreferrer">{contacts.address}</a><a className="block hover:text-street" href={contacts.vk} target="_blank" rel="noopener noreferrer">ВКонтакте</a></div>
        <Navigation className="flex flex-col gap-3 md:items-end" />
      </Container>
      <Container className="mt-10 font-mono text-xs text-dust">© {new Date().getFullYear()} {contacts.brand}. ALL RIGHTS RESERVED.<br />3D MODEL: «NISSAN SKYLINE GTR R35» BY BLACK SNOW, CC BY 4.0 (<a className="underline hover:text-street" href="https://sketchfab.com/3d-models/nissan-skyline-gtr-r35-7b142ea3376e4811a326256c59bbc7a2" target="_blank" rel="noopener noreferrer">SKETCHFAB</a>)</Container>
    </footer>
  );
}
