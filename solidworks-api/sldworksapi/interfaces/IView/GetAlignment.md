---
type: method
interface: IView
member: GetAlignment
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.GetAlignment

Gets the alignment information of this view.

## Signature

```csharp
System.Int32 GetAlignment()
```

## Return Value

Alignment information as defined in swViewAlignment_e

## Remarks

The alignment information returned indicates if:
- This view is aligned with a parent view.
- There are child views that are aligned with this view.

## See Also

- `IView.AlignWithView`
- `IView.RemoveAlignment`
- `IView.UseDefaultAlignment`
