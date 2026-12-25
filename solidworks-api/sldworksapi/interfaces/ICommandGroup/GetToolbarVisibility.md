---
type: method
interface: ICommandGroup
member: GetToolbarVisibility
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [ui]
---

# ICommandGroup.GetToolbarVisibility

Gets whether this toolbar is visible.

## Signature

```csharp
System.Boolean GetToolbarVisibility(System.Int32 SwContext)
```

## Parameters

- `SwContext` (System.Int32): Context in which to show or hide toolbar as defined in swDocumentTypes_e

## Return Value

True to show the toolbar, false to hide it

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICommandGroup.SetToolbarVisibility`
- `ICommandGroup.HasToolbar`
