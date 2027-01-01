import {screenshotSubscriptions, type MarketingCopy, type ScreenshotName} from '@/lib/marketing';

// Names the subscription a screen needs, under its caption. Screens that are
// free show nothing.
export default function SubscriptionLabel({
  name,
  labels
}: {
  name: ScreenshotName;
  labels: MarketingCopy['product']['subscriptionLabels'];
}) {
  const subscription = screenshotSubscriptions[name];
  if (!subscription) return null;
  return (
    <span className="mt-1 block font-sans text-sm font-semibold theme-eyebrow">
      {labels[subscription]}
    </span>
  );
}
