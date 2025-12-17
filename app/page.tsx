import Image from 'next/image';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-r from-indigo-50 to-white flex items-center justify-center px-6 py-12">
      <div className="flex flex-col lg:flex-row items-center gap-10 max-w-5xl mx-auto">
        {/* Hero Illustration */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <Image
            src="/images/todo.jpg"
            alt="Todo App Illustration"
            width={380}
            height={380}
            className="rounded-xl shadow-lg"
            priority
          />
        </div>

        {/* Text & CTA */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-5xl font-extrabold text-indigo-900 mb-4">
            Manage Your Tasks Efficiently
          </h1>

          <p className="text-lg text-gray-700 mb-6">
            A simple and intuitive Todo app to track your daily productivity.
            Add new tasks, check them off, and stay organized effortlessly.
          </p>

          <Link
            href="/login"
            className={buttonVariants({ variant: 'default' })}
          >
            Get Started
          </Link>
        </div>
      </div>
    </main>
  );
}
