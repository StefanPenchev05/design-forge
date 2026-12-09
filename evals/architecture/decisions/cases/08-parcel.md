# Existing package boundaries

Add a read-only customs badge to one shipment screen in a modular monorepo. The API already returns a customs state. An engineer proposes migrating the workspace to a new frontend folder taxonomy.

## Supplied inspection evidence

```text
apps/console            composes @desk/shipments, @desk/ui
packages/shipments       exports details and a read-model selector
packages/customs         validates customs decisions in the backend console
packages/ui              contains the Badge primitive
```

The shipment team owns its public read model. An existing lint rule blocks imports from another package's src path. A stale UI helper deep-imports a private formatter from customs. Shared UI cannot import business packages. The badge applies only to shipments. The normal CI gate covers the production build and the dependency graph.
