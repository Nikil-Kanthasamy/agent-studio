// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// Published to this repository's GitHub Pages project site.
export default defineConfig({
  site: "https://Nikil-Kanthasamy.github.io",
  base: "/agent-studio",
  integrations: [
    starlight({
      title: "Tembo Agent Studio",
      favicon: "/favicon.svg",
      customCss: ["./src/styles/custom.css"],
      components: {
        SocialIcons: "./src/components/SocialIcons.astro",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/Nikil-Kanthasamy/agent-studio",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/Nikil-Kanthasamy/agent-studio/edit/main/docs/",
      },
      sidebar: [
        { label: "Start here", items: [
          { label: "Introduction", slug: "introduction" },
          { label: "Getting started", slug: "getting-started" },
          { label: "Core concepts", slug: "core-concepts" },
        ]},
        { label: "Building agents", items: [
          { label: "Authoring agents", slug: "authoring-agents" },
          { label: "Agent library", slug: "agent-library" },
          { label: "Example Agents", slug: "example-agents" },
          { label: "Agent lifecycle", slug: "agent-lifecycle" },
          { label: "Agent evals", slug: "agent-evals" },
          { label: "Sidecar Python tools", slug: "sidecar-python-tools" },
        ]},
        { label: "Running & automating", items: [
          { label: "Running agents", slug: "running-agents" },
          { label: "Automations & triggers", slug: "automations-triggers" },
        ]},
        { label: "Integrations", items: [
          { label: "Connections", slug: "connections" },
          { label: "Skills", slug: "skills" },
          { label: "Tools & Tool uses", slug: "tools-and-tool-uses" },
          { label: "Slack apps", slug: "slack-apps" },
          { label: "Text messages", slug: "text-messages" },
        ]},
        { label: "Programmatic access", items: [
          { label: "REST API", slug: "api" },
          { label: "MCP server", slug: "mcp" },
        ]},
        { label: "Observability & governance", items: [
          { label: "Dashboard & Runs", slug: "dashboard-and-runs" },
          { label: "Tasks Inbox", slug: "tasks-inbox" },
          { label: "Improvements", slug: "improvements" },
          { label: "Audit & roles", slug: "audit-and-roles" },
        ]},
        { label: "Administration", items: [
          { label: "Settings", slug: "settings" },
          { label: "Troubleshooting", slug: "troubleshooting" },
        ]},
        { label: "Self-hosting", items: [
          { label: "Admin introduction", slug: "admin-introduction" },
          { label: "Instance administration", slug: "instance-admin" },
          { label: "Setup checklist", slug: "customer-setup" },
          { label: "Deploy on Railway", slug: "deploy-railway" },
          { label: "Deploy on AWS", slug: "deploy-aws" },
          { label: "Deploy on Vercel", slug: "deploy-vercel" },
        ]},
        { label: "Project", items: [
          { label: "Changelog", slug: "changelog" },
          { label: "Roadmap", slug: "roadmap" },
        ]},
      ],
    }),
  ],
});
