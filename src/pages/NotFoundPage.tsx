import { ButtonLink } from '../components/Buttons';
import { pages } from '../config/pages';
import { PageHero } from '../sections/PageSections';

/** Custom 404. GitHub Pages serves 404.html (with a real 404 status) for any unknown URL. */
export function NotFoundPage() {
  return (
    <PageHero
      meta={pages.notFound}
      variant="404"
      title="This page could not be found"
      lead="The link may be outdated or the address may have a typo. Try one of these instead."
      actions={
        <>
          <ButtonLink to="/">Go to the homepage</ButtonLink>
          <ButtonLink to="/services/" variant="ghost">
            View services
          </ButtonLink>
          <ButtonLink to="/contact/" variant="ghost">
            Contact us
          </ButtonLink>
        </>
      }
    >
      <p className="big-404" aria-hidden="true">
        404
      </p>
    </PageHero>
  );
}
