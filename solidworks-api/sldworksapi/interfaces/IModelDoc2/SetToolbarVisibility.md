---
type: method
interface: IModelDoc2
member: SetToolbarVisibility
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetToolbarVisibility

Sets the visibility of a toolbar.

## Signature

```csharp
void SetToolbarVisibility(System.Int32 Toolbar, System.Boolean Visibility)
```

## Parameters

- `Toolbar` (System.Int32): Identifier of toolbar as defined in swToolbar_e
- `Visibility` (System.Boolean): True if the toolbar is visible, false if hidden

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetToolbarVisibility`
- `ISldWorks.AddToolbar4`
- `ISldWorks.GetToolbarState2`
- `ISldWorks.GetToolbarDock2`
- `ISldWorks.HideToolbar2`
- `ISldWorks.RemoveToolbar2`
- `ISldWorks.SetToolbarDock2`
- `ISldWorks.ShowToolbar2`
- `ICommandGroup`
- `ICommandManager`
