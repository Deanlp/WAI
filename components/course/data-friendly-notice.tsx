import { Zap } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function DataFriendlyNotice() {
  return (
    <Alert variant="warning">
      <Zap className="h-4 w-4" aria-hidden="true" />
      <AlertTitle>Data-friendly &amp; load-shedding friendly</AlertTitle>
      <AlertDescription>
        Every lesson is text-first and works on a phone. Videos are optional and only load if you tap play – so you can
        learn on limited data or during load shedding, at your own pace.
      </AlertDescription>
    </Alert>
  );
}
