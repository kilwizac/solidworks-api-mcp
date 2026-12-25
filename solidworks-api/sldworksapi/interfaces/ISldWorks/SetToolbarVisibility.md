---
type: method
interface: ISldWorks
member: SetToolbarVisibility
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP3
categories: [core, documents, ui]
---

# ISldWorks.SetToolbarVisibility

Sets whether the specified toolbar is visible.

## Signature

```csharp
void SetToolbarVisibility(System.Int32 Toolbar, System.Boolean Visibility)
```

## Parameters

- `Toolbar` (System.Int32): Identifier of toolbar as defined in swToolbar_e
- `Visibility` (System.Boolean): True to show the toolbar, false to hide it

## Availability

SOLIDWORKS 2009 SP03, Revision Number 17.3

## See Also

- `ISldWorks.GetToolbarVisibility`
- `ISldWorks.GetToolbarState2`
- `ISldWorks.HideToolbar2`
- `ISldWorks.ShowToolbar2`
- `IModelDoc2.GetToolbarVisibility`
- `IModelDoc2.SetToolbarVisibility`
- `ISldWorks.AddToolbar5`
