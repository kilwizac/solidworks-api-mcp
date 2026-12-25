---
type: method
interface: IModelDoc2
member: GetToolbarVisibility
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetToolbarVisibility

Gets the visibility of a toolbar.

## Signature

```csharp
System.Boolean GetToolbarVisibility(System.Int32 Toolbar)
```

## Parameters

- `Toolbar` (System.Int32): Identifier of toolbar as defined in swToolbar_e

## Return Value

True if the toolbar is visible, false if it is hidden

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SetToolbarVisibility`
- `IModelDoc2.Toolbars`
- `ISldWorks.AddToolbar4`
- `ISldWorks.GetToolbarState2`
- `ISldWorks.GetToolbarDock2`
- `ISldWorks.HideToolbar2`
- `ISldWorks.RemoveToolbar2`
- `ISldWorks.SetToolbarDock2`
- `ISldWorks.ShowToolbar2`
- `ICommandManager`
- `ICommandGroup`
