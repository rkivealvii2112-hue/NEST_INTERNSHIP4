import { Ca as createOperatorSubscriber, ka as noop, wa as operate } from "./_resource-chunk-DHtjLh45.js";
import { t as innerFrom } from "./innerFrom-BAwMbAOL.js";
// node_modules/rxjs/dist/esm5/internal/operators/takeUntil.js
function takeUntil(notifier) {
	return operate(function(source, subscriber) {
		innerFrom(notifier).subscribe(createOperatorSubscriber(subscriber, function() {
			return subscriber.complete();
		}, noop));
		!subscriber.closed && source.subscribe(subscriber);
	});
}
export { takeUntil as t };
