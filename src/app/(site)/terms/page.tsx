import type { Metadata } from "next";
import { Prose } from "@/components/mdx/Prose";
import { PageHero } from "@/components/sections/PageHero";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of use",
  description: "The terms for using the TechieBreed website and TechieBreed online services, including the PostEleos social media scheduler.",
  path: "/terms",
});

/** Change this date whenever the terms below change. */
const UPDATED = "22 December 2026";

function terms(): string {
  const email = site.contact.email;
  return `
## Who we are

These terms are an agreement between you and TechieBreed Consults ("TechieBreed", "we", "us" or "our"), a business registered in Nigeria.

They apply when you use:

- this website, ${site.url.replace(/^https?:\/\//, "")};
- **PostEleos**, our social media scheduler at [eleos.techiebreed.org](https://eleos.techiebreed.org), which lets you plan, schedule and publish posts to social networks such as LinkedIn, Facebook, Instagram and TikTok;
- any other online service we run that links to these terms.

By using one of these services you agree to these terms. If you use a service on behalf of a company, you confirm that you can accept these terms for that company. If you do not agree, please do not use the service.

The TechieBreed Academy learning hub at [academy.techiebreed.org](${site.academyHubUrl}) has its own terms.

## Your account

- Some services, such as PostEleos, need an account. Give accurate details and keep your password safe. You are responsible for what happens under your account.
- Tell us straight away at [${email}](mailto:${email}) if you think someone else is using your account.
- Access to PostEleos is by invitation. We may decline or close an account that breaks these terms.

## Connecting your social media accounts

PostEleos works by connecting to your accounts on other platforms, such as LinkedIn, Meta (Facebook and Instagram) and TikTok.

- You connect an account by signing in on that platform's own page and approving the access PostEleos asks for. We never see your password for those platforms.
- PostEleos uses that access only to do what you ask: show your connected profiles and Pages, publish or schedule the posts you create, and show results such as post insights.
- You must have the right to manage every account and Page you connect, and you must follow each platform's own rules, for example the [TikTok Terms of Service](https://www.tiktok.com/legal/terms-of-service), [Meta's Terms](https://www.facebook.com/terms) and the [LinkedIn User Agreement](https://www.linkedin.com/legal/user-agreement).
- You can disconnect an account at any time in PostEleos, or remove PostEleos's access in the platform's own settings. When you do, we stop using that access.
- Those platforms are run by other companies. We are not responsible for their services, their decisions about your content or account, or changes they make to their features.

## Your content

- Everything you write, upload or schedule in PostEleos stays yours.
- You give us permission to store, process and send your content only as needed to run the service for you, for example to publish a post at the time you chose.
- You are responsible for your content. Make sure you have the rights to it, and do not post anything that is unlawful, misleading, hateful, harassing, infringes someone else's rights, or breaks the rules of the platform you post to.
- We may remove content or pause scheduled posts that break these terms or the law.

## Acceptable use

Do not:

- use our services for spam, fraud or anything illegal;
- try to get into accounts, systems or data you are not allowed to reach;
- interfere with, overload or try to break our services;
- copy, resell or reverse-engineer our services, except where the licence of open-source parts allows it (see below).

## Open-source software

PostEleos is based on [Postiz](https://github.com/gitroomhq/postiz-app), which is open source under the GNU Affero General Public License v3.0. The source code of PostEleos is available at [github.com/GospelBreed/posteleos](https://github.com/GospelBreed/posteleos). Nothing in these terms limits the rights that licence gives you.

## Availability

We work to keep our services running, but we do not promise that they will always be available, error-free or that every scheduled post will be published on time. Other platforms can reject or delay a post, change their rules, or cut access. Keep your own copies of anything important.

We may change, pause or stop a service. Where we can, we will tell you in advance.

## Fees

The website and PostEleos are currently provided without charge. If we introduce paid plans, we will tell you the price before you are asked to pay, and nothing will be charged without your agreement.

## Privacy

How we handle personal information is explained in our [privacy policy](/privacy).

## Liability

Our services are provided "as is". To the extent the law allows, TechieBreed is not liable for indirect or consequential losses, such as lost profits, lost data or harm to reputation, or for losses caused by other platforms. Nothing in these terms limits liability that cannot be limited by law.

## Ending your use

You can stop using our services at any time and ask us to delete your PostEleos account by emailing [${email}](mailto:${email}). We may suspend or close access if these terms are broken. The sections on your content, liability and governing law still apply after access ends.

## Changes to these terms

We may update these terms. The date at the top shows when they last changed. If a change is significant, we will tell PostEleos users before it takes effect. Using a service after a change means you accept the new terms.

## Governing law

These terms are governed by the laws of the Federal Republic of Nigeria. We will try to resolve any disagreement by talking first; if that fails, the courts of Nigeria will decide it.

## Contact

Questions about these terms: email [${email}](mailto:${email}).
`;
}

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms" title="Terms of use" intro={`The terms for using TechieBreed's website and online services, including PostEleos. Last updated ${UPDATED}.`} />
      <article className="container-x max-w-[860px] py-14 md:py-20" aria-label="Terms of use">
        <Prose source={terms()} />
      </article>
    </>
  );
}
