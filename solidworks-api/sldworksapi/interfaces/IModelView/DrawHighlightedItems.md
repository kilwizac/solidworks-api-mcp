---
type: method
interface: IModelView
member: DrawHighlightedItems
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IModelView.DrawHighlightedItems

Draws or redraws the highlighted items.

## Signature

```csharp
void DrawHighlightedItems()
```

## Remarks

This method is useful in applications that handle repainting if you want highlighting
to be visible. When called, the currently highlighted items are painted.
