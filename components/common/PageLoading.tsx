import { Loader } from "@/components/ui/Loader";
import { Container } from "@/components/common/Container";

export function PageLoading({ label }: { label?: string }) {
  return (
    <Container>
      <Loader label={label} />
    </Container>
  );
}
