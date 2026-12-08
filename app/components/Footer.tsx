import Image from 'next/image';
import Link from 'next/link';
import { CategoryLabel, HandLettering } from './HandLettering';
import { NewsletterForm } from './NewsletterForm';

export function Footer() {
  return (
    <footer className='mt-12 border-t border-ink/10 sm:mt-32'>
      <div className='mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 md:grid-cols-4'>
        <div>
          <Link
            href='/'
            aria-label='Congress of Beauty — home'
            className='group relative inline-block'
          >
            <Image
              src='/images/horizontal_logo_with_text.svg'
              alt='Congress of Beauty'
              width={953}
              height={390}
              unoptimized
              className='h-[3.63rem] w-auto transition-opacity duration-150 group-hover:opacity-0'
            />
            <Image
              src='/images/horizontal_logo_with_text-green.svg'
              alt=''
              aria-hidden
              width={953}
              height={390}
              unoptimized
              className='absolute inset-0 h-full w-full opacity-0 transition-opacity duration-150 group-hover:opacity-100'
            />
          </Link>
        </div>

        <div>
          <div className='text-base font-medium'>Shop</div>
          <ul className='mt-3 space-y-2 text-base text-ink/60'>
            <li>
              <Link
                href='/artwork/paintings'
                className='inline-flex opacity-60 hover:opacity-100'
              >
                <CategoryLabel slug='paintings' title='Paintings' />
              </Link>
            </li>
            <li>
              <Link
                href='/artwork/drawings'
                className='inline-flex opacity-60 hover:opacity-100'
              >
                <CategoryLabel slug='drawings' title='Drawings' />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <HandLettering word='studio' className='h-5 w-auto' />
          <ul className='mt-3 space-y-2 text-base text-ink/60'>
            <li>
              <Link
                href='/about'
                className='hover:text-ink'
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href='/contact'
                className='hover:text-ink'
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className='text-base font-medium'>Newsletter</div>
          <p className='mt-3 text-base text-ink/60'>
            Sign up for occasional updates on new work.
          </p>
          <NewsletterForm />
        </div>
      </div>
      <div className='border-t border-ink/10'>
        <div className='mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-6 text-sm text-ink/50 sm:flex-row sm:items-center'>
          <div>© {new Date().getFullYear()} Congress of Beauty</div>
          <div className='flex gap-4'>
            <Link
              href='/policies/shipping'
              className='hover:text-ink'
            >
              Shipping
            </Link>
            <Link
              href='/policies/returns'
              className='hover:text-ink'
            >
              Returns
            </Link>
            <Link
              href='/policies/privacy'
              className='hover:text-ink'
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
