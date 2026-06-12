# CreatiBI Capability Breakdown and MY-BI Mapping

Research targets:

- `https://creatibi.cn/en-US`
- `https://app.creatibi.cn/advertising`

## Public Website Positioning

The public site positions the product as a creative workflow and advertising BI system:

- Boost ROAS through creative and media data integration.
- Connect creative platforms, ad channels, workflow, and reporting.
- Support mainstream advertising platforms such as Google Ads, Meta Ads, TikTok Ads, ByteDance Ads, Tencent Ads, and Kuaishou Ads.
- Present four solution surfaces: Repository, Projects, Promotion, and Reports.
- Highlight creative performance attribution, efficiency improvement, conversion growth, and cost reduction.

## App Workspace Structure

The app uses a two-level navigation model:

- Primary rail: Creation, Repository, Advertising, Company.
- Creation workspace: Home, My Tasks, Inbox, Projects, Portfolios, Starred, workspace/project shortcuts.
- Project detail tabs: Overview, List, Media, Workflow, Timeline, Asset, Distribute.

## Observed Capabilities

### Creation

- Workspace home with recent projects, team members, scripts, statistics, learning links, and recommended templates.
- Task management for scripts, media, and workflow tasks.
- Inbox for activity updates, invitations, requests, mentions, and collaboration notifications.
- Project list with owner, member, portfolio, status, modification, and created-at fields.
- Project table/list with script tasks, writer, planner, due date, filters, sorting, hidden fields, and grouping.
- Project tabs for media, workflow, timeline, asset linking, and distribution.

### Repository

- First-run guide for archiving projects and organizing creative materials.
- Local upload and `.cbipack` import.
- Asset collection, multi-layer folder classification, tagging, star rating, batch processing, shot analysis, custom rules, and package export/import.

### Advertising

- Current app page shows a next-generation ad system concept rather than a complete production dashboard.
- Stated direction: agent-driven ad launch, audience scanning, creative recommendation, automated material replenishment, cross-platform campaign setup, and risk monitoring.

### Reports and Attribution

- Public site emphasizes creative performance attribution models.
- The model is framed around identifying creative elements that work, linking them to ROAS, conversion, cost, and optimization decisions.

### Company

- Personal home, teams, workspace, member management, plan/billing, and admin settings.

## MY-BI Implementation Scope

Implemented in this repository:

- React/Vite single-page workspace.
- Original MY-BI brand, not copied CreatiBI branding or media assets.
- Primary rail and secondary navigation matching the observed module structure.
- Creation dashboard with KPIs, script queue, project shortcut, workflow pipeline, and template recommendations.
- Project detail with tabs, task table, media grid, workflow board, asset panel, and distribution panel.
- Repository with upload/import actions, smart tagging, star rating, batch AI actions, and asset cards.
- Advertising launchpad with Data Agent, Creative Agent, Execution Agent, Risk Agent, terminal-style run log, channel matrix, and attribution signals.
- Inbox, portfolios, and company/team management surfaces.
- Responsive desktop and mobile layouts.

## Production Integration Points

The current project is a runnable prototype using static data. A production build would add:

- Authentication and workspace tenancy.
- File storage and media processing.
- `.cbipack` parser/exporter.
- Workflow event persistence and task permissions.
- Ad-platform API connectors.
- BI warehouse queries and attribution model jobs.
- Realtime notification and review/comment services.
