# Choose an application architecture

Use for a new application, a workflow crossing modules or a requested structural change. For an existing caller correction, inspect its nearest owner and an unaffected caller. A static publication can stay HTML and CSS. Follow the established framework, rendering model and router, including in non-React projects.

Trace one representative task from route to UI event, rule, data owner and resulting feedback. Inspect the entry and route tree, providers, neighboring feature, TS configuration and path aliases, lockfile, store and data clients, test scripts and deployment target. Identify server/client boundaries, existing public APIs and who maintains each part. Establish real constraints on independent releases, permissions, latency or team ownership. If evidence is missing, keep the choice reversible.

| Evidence in the project | Smallest useful organization | What would justify another boundary? |
| --- | --- | --- |
| One reading page or self-contained component | Compose sections, content and styles next to the page. A proof switcher owns its own index. | A second reader of the content, independent editing or a new workflow. |
| Several meaningful features in a new app | Default to feature modules. Routes compose them. Keep feature UI, state, adapters and tests close to the job. | The same rule is changing in several workflows, or an external integration is hard to substitute. |
| Meaning varies across business contexts, or a command must preserve an invariant | Model the contexts and rule in the product's language. Introduce a pure policy and an application use case where the rule actually runs. | A second adapter, atomic operation or independent owner. |
| Workflows need to outlive a vendor, renderer or transport | Clean or hexagonal boundaries put the required operation behind a port owned by its consumer. Compose adapters at the edge. | Another implementation or an important failure path pays for the port. |
| Product already uses Feature-Sliced Design | Honor its layers, slices, segments and public APIs. Enforce permitted imports and keep internal files private. | Split a slice when responsibilities and change patterns diverge. |
| Independently built apps or libraries share a repository | Use workspace packages and explicit exports for real build, deployment or team boundaries. Keep feature organization inside packages. | A package needs a separate contract and consumer. |
| Project has its own working architecture | Extend its closest equivalent and preserve imports, routing and state ownership. | Propose an incremental migration only for a demonstrated cost and a defined affected flow. |

These choices can coexist. A monorepo sets package boundaries. Feature slicing determines where code lives and how modules import one another. DDD establishes business meaning. Ports isolate specific dependencies. A small feature can earn one of these techniques without reorganizing its neighbors.

Read only the subject the trace exposes: [files and dependency direction](structure.md), [business invariants](domain.md), [state ownership](state.md), [Redux](redux.md), [remote data](data.md), [form workflows](forms.md), or [tests and runtime cost](verification.md). In the shared contract name the chosen approach, owner of the consequential state, one alternative ruled out by the evidence and the check that could invalidate the choice. Deliver the working path.

**Evidence.** The dispatch example below uses domain rules inside a feature-organized React application. FSD, monorepo and server-rendered alternatives here are documentation-backed selection guidance. Inspect the consumer's actual versions before selecting APIs. [Dispatch fixture](../../assets/fixtures/service-dispatch/) · [FSD layers](https://feature-sliced.design/docs/reference/layers) · [Framework routing conventions](https://nextjs.org/docs/app/getting-started/project-structure) · [Nx module boundaries](https://nx.dev/docs/features/enforce-module-boundaries)
