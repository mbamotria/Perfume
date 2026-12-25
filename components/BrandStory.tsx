"use client";

import { supabase } from '../src/lib/supabase';
import { useState, useEffect } from 'react';

export default function BrandStory() {
  const [story, setStory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStory();
  }, []);

  async function fetchStory() {
    try {
      const { data, error } = await supabase
        .from('brand_story')
        .select('*')
        .single();

      if (error) throw error;
      setStory(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load brand story');
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  if (!story) return null;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="rounded-2xl bg-rose-50 p-8 md:p-12">
          <img
            src={story.image_url}
            alt={story.title}
            className="w-full h-48 object-cover rounded-xl mb-6"
          />
          <h2 className="text-3xl md:text-4xl font-bold text-rose-900 mb-4">
            {story.title}
          </h2>
          <p className="text-rose-600 leading-relaxed">
            {story.content}
          </p>
        </div>
      </div>
    </section>
  );
}