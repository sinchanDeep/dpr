import { isClerkAPIResponseError, useSignIn, useSignUp, useSSO } from '@clerk/expo';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';

WebBrowser.maybeCompleteAuthSession();

const prompts: Record<string, string> = {
  form_password_incorrect: 'Wrong password. Try again, or reset it.',
  form_password_validation_failed: 'Wrong password. Try again, or reset it.',
  form_identifier_not_found: "Couldn't find an account with that username or email.",
  form_param_format_invalid: 'Enter a valid username or email.',
  form_param_nil: 'Enter your username or email and password.',
  form_password_pwned: 'This password was in a data breach. Reset it before signing in.',
  form_password_compromised: 'This password may be compromised. Reset it before signing in.',
  form_code_incorrect: 'That code is incorrect.',
  form_code_expired: 'That code has expired. Request a new one.',
  verification_expired: 'That code has expired. Request a new one.',
  verification_failed: 'That code could not be verified.',
  too_many_requests: 'Too many attempts. Wait a moment and try again.',
  user_locked: 'This account is locked. Try again later.',
};

const clerkDetails = (e: unknown) => {
  if (!e || typeof e !== 'object') return {};
  const value = e as {
    code?: string;
    message?: string;
    longMessage?: string;
    errors?: { code?: string; message?: string; longMessage?: string; meta?: { remainingAttempts?: number } }[];
  };
  const first = value.errors?.[0];
  return {
    code: first?.code ?? value.code,
    text: first?.longMessage ?? first?.message ?? value.longMessage,
    attempts: first?.meta?.remainingAttempts,
    fallback: value.message,
  };
};

const message = (e: unknown) => {
  if (isClerkAPIResponseError(e)) {
    const first = e.errors[0];
    const prompt = first?.code ? prompts[first.code] : undefined;
    const attempts = first?.meta?.remainingAttempts;
    const base = prompt ?? first?.longMessage ?? first?.message ?? e.message;
    return attempts != null ? `${base} ${attempts} attempt${attempts === 1 ? '' : 's'} left.` : base;
  }
  const { code, text, attempts, fallback } = clerkDetails(e);
  const prompt = code ? prompts[code] : undefined;
  const cleaned = (text ?? fallback ?? '').replace(/^Clerk:\s*/i, '').split('\n')[0].trim();
  const base = prompt ?? (cleaned || 'Something went wrong. Please try again.');
  return attempts != null ? `${base} ${attempts} attempt${attempts === 1 ? '' : 's'} left.` : base;
};

export function useLogin() {
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const { startSSOFlow } = useSSO();

  // which flow is waiting for an emailed code
  const [pending, setPending] = useState<'signIn' | 'signUp' | 'reset' | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async (task: () => Promise<void>) => {
    setLoading(true);
    setError('');
    try {
      await task();
    } catch (e) {
      setError(message(e));
    } finally {
      setLoading(false);
    }
  };

  const check = async (request: Promise<{ error: unknown }>) => {
    const { error } = await request;
    if (error) {
    console.log('Clerk error:', JSON.stringify(error, null, 2));
    throw error;
  }
  };

  const login = (emailAddress: string, password: string) =>
    run(async () => {
      await check(signIn.password({ emailAddress, password }));
      console.log(signIn.status)

      if (signIn.status === 'complete') await check(signIn.finalize());
      else if (signIn.status === 'needs_client_trust') {
        // new device: Clerk asks for an emailed code
        await check(signIn.mfa.sendEmailCode());
        setPending('signIn');
      } else {
        throw new Error(`Login incomplete: ${signIn.status}`)
    };
    });

  const register = (emailAddress: string, password: string, username: string) =>
    run(async () => {
      await check(signUp.password({ emailAddress, password, username }));
      await check(signUp.verifications.sendEmailCode());
      setPending('signUp');
    });

  const verify = (code: string) =>
    run(async () => {
      if (pending === 'signIn') await check(signIn.mfa.verifyEmailCode({ code }));
      else if (pending === 'signUp') await check(signUp.verifications.verifyEmailCode({ code }));
      else return;
      const flow = pending === 'signIn' ? signIn : signUp;
      console.log('pending:', pending, 'status:', flow.status);
      if (flow.status !== 'complete') throw new Error(`Incomplete: ${flow.status}`);
      await check(flow.finalize());
    });

  const google = () =>
    run(async () => {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: 'oauth_google',
        redirectUrl: AuthSession.makeRedirectUri(),
      });
      if (createdSessionId) await setActive!({ session: createdSessionId });
    });

  const sendResetCode = (emailAddress: string) =>
    run(async () => {
      await check(signIn.create({ identifier: emailAddress }));
      await check(signIn.resetPasswordEmailCode.sendCode());
      setPending('reset');
    });

  const confirmReset = (code: string, password: string) =>
    run(async () => {
      await check(signIn.resetPasswordEmailCode.verifyCode({ code }));
      await check(signIn.resetPasswordEmailCode.submitPassword({ password }));
      if (signIn.status !== 'complete') throw new Error(`Reset incomplete: ${signIn.status}`);
      await check(signIn.finalize());
    });

  const reset = () => {
    setPending(null);
    setError('');
  };

  return { needsCode: pending !== null, loading, error, login, register, verify, google, reset, sendResetCode, confirmReset };
}