---
type: method
interface: ISldWorks
member: GetToolbarVisibility
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP3
categories: [core, documents, ui]
---

# ISldWorks.GetToolbarVisibility

Gets whether this toolbar is visible.

## Signature

```csharp
System.Boolean GetToolbarVisibility(System.Int32 Toolbar)
```

## Parameters

- `Toolbar` (System.Int32): Identifier of toolbar as defined in swToolbar_e

## Return Value

True if the toolbar is visible, false if it is hidden

## Availability

SOLIDWORKS 2009 SP03, Revision Number 17.3

## See Also

- `ISldWorks.SetToolbarVisibility`
- `ISldWorks.HideToolbar2`
- `ISldWorks.GetToolbarState2`
- `IModelDoc2.GetToolbarVisibility`
- `IModelDoc2.SetToolbarVisibility`
- `ISldWorks.AddToolbar5`
