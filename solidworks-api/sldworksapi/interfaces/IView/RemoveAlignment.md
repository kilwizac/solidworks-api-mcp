---
type: method
interface: IView
member: RemoveAlignment
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.RemoveAlignment

Removes the alignment from this drawing view.

## Signature

```csharp
void RemoveAlignment()
```

## Remarks

Using this method on a view only removes the alignment information from that view. It does not remove the alignments any child views have with this view.

## See Also

- `IView.AlignWithView`
- `IView.UseDefaultAlignment`
- `IView.GetAlignment`
