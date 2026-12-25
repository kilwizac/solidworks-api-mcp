---
type: method
interface: IView
member: SetVisible
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [drawings, ui]
---

# IView.SetVisible

Sets the visibility of this drawing view.

## Signature

```csharp
void SetVisible(System.Boolean Visible, System.Boolean DependentsToo)
```

## Parameters

- `Visible` (System.Boolean): True to set the view to visible, false to not
- `DependentsToo` (System.Boolean): True to set the dependents of this view to visible, false to not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 10.0

## See Also

- `IView.GetVisible`
