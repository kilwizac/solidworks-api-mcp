---
type: method
interface: ICommandGroup
member: SetToolbarVisibility
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP4
categories: [ui]
---

# ICommandGroup.SetToolbarVisibility

Sets the visibility of the toolbar in the CommandGroup.

## Signature

```csharp
void SetToolbarVisibility(System.Boolean Visible, System.Int32 Mask)
```

## Parameters

- `Visible` (System.Boolean): True to show the toolbar, false to hide it
- `Mask` (System.Int32): Context in which to show or hide toolbar as defined in swDocTemplateTypes_e

## Availability

SOLIDWORKS 2006 SP4, Revision Number 14

## See Also

- `ICommandGroup.HasMenu`
- `ICommandGroup.HasToolbar`
- `ICommandManager.AddContextMenu`
