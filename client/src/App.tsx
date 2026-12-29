import { Router, Switch, Route } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import Home from '@/pages/home';
import CaseStudyPage from '@/pages/case-study';
import Projects from '@/pages/projects';
import About from '@/pages/about';
import Resume from '@/pages/resume';
import NotFound from '@/pages/not-found';

// Every route is prerendered to static HTML at build time (scripts/prerender.mjs),
// then hydrated here. Internal links are plain <a>, so each page is a real document.
export default function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <ErrorBoundary>
      <Router ssrPath={ssrPath}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/projects" component={Projects} />
          <Route path="/about" component={About} />
          <Route path="/resume" component={Resume} />
          <Route path="/work/:slug">{(params) => <CaseStudyPage slug={params.slug} />}</Route>
          <Route component={NotFound} />
        </Switch>
      </Router>
    </ErrorBoundary>
  );
}
