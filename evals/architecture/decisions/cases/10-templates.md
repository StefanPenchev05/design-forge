# Archive requests

A server-rendered archive uses Django templates. Add a request form that is usable with JavaScript disabled. The edition team asks whether the new React architecture work implies a migration.

## Supplied inspection evidence

```html
<form method="post">
  {% csrf_token %}
  {{ form.as_div }}
  <button type="submit">Request a viewing</button>
</form>
```

The existing Django Form validates accession plus requested civil date. The POST handler checks permissions, writes the request and redirects after success. Invalid POSTs render the bound form, preserving values. There is no interactive React island or frontend package manager. Duplicate requests already have a uniqueness constraint in the database. Staff prefer existing templates and translation utilities.
