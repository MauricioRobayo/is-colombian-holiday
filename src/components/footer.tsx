import { ColfirmaLink } from "./colfirma-link";
import { EmailObfuscator } from "./email-obfuscator";
import { Wrapper } from "./wrapper";
import { YearsList } from "./years-list";

export function Footer() {
  return (
    <footer className="grid place-items-center bg-violet-600 p-4 text-center text-white">
      <Wrapper>
        <YearsList />
      </Wrapper>
      <Wrapper>
        <h4 className="text-md mb-4 font-bold">Public Holidays in Colombia</h4>
        <p className="mb-4">
          Colombia has 18 holidays (12 Catholic holidays and 6 Civic holidays),
          plus Palm and Easter Sunday.
        </p>
        <p className="mb-4">
          Doing business in Colombia? Verify any company with{" "}
          <ColfirmaLink medium="footer" />.
        </p>
        <p>Something wrong? Let us know:</p>
        <p>
          <EmailObfuscator email="info@iscolombian.holiday"></EmailObfuscator>
        </p>
      </Wrapper>
    </footer>
  );
}
