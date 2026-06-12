export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  // Static routes
  const routes = [
    '',
    '/doctor',
    '/company/about',
    '/company/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : 0.8,
  }));

  let dynamicRoutes = [];

  try {
    // 1. Fetch Treatments & Cities to build treatments and city-treatment combinations
    const treatmentsRes = await fetch(`${apiUrl}/treatments`, { next: { revalidate: 3600 } });
    const citiesRes = await fetch(`${apiUrl}/cities`, { next: { revalidate: 3600 } });
    
    let treatments = [];
    let cities = [];

    if (treatmentsRes.ok) {
      const json = await treatmentsRes.json();
      treatments = json.data || [];
      const treatmentRoutes = treatments.map((item) => ({
        url: `${baseUrl}/treatment/${item.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      }));
      dynamicRoutes = [...dynamicRoutes, ...treatmentRoutes];
    }

    if (citiesRes.ok) {
      const json = await citiesRes.json();
      cities = json.data || [];
    }

    // Generate [city]/[treatment] combinations
    if (cities.length > 0 && treatments.length > 0) {
      const cityTreatmentRoutes = [];
      cities.forEach((city) => {
        treatments.forEach((treatment) => {
          cityTreatmentRoutes.push({
            url: `${baseUrl}/${city.slug}/${treatment.slug}`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.6,
          });
        });
      });
      dynamicRoutes = [...dynamicRoutes, ...cityTreatmentRoutes];
    }

    // 2. Fetch Doctors to build doctor profile pages
    const doctorsRes = await fetch(`${apiUrl}/doctors`, { next: { revalidate: 3600 } });
    if (doctorsRes.ok) {
      const json = await doctorsRes.json();
      const doctors = json.data || [];
      const doctorRoutes = doctors.map((item) => ({
        url: `${baseUrl}/doctor/${item.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      }));
      dynamicRoutes = [...dynamicRoutes, ...doctorRoutes];
    }

    // 3. Fetch Blogs to build blog post details pages
    const blogsRes = await fetch(`${apiUrl}/blogs`, { next: { revalidate: 3600 } });
    if (blogsRes.ok) {
      const json = await blogsRes.json();
      const blogs = json.data || [];
      const blogRoutes = blogs.map((item) => ({
        url: `${baseUrl}/blog/${item.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.6,
      }));
      dynamicRoutes = [...dynamicRoutes, ...blogRoutes];
    }
  } catch (error) {
    console.error('Error generating dynamic sitemap routes:', error);
  }

  return [...routes, ...dynamicRoutes];
}
