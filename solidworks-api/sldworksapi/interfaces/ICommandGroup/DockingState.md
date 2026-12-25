---
type: property
interface: ICommandGroup
member: DockingState
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP5
categories: [ui]
readonly: false
---

# ICommandGroup.DockingState

Gets or sets the docking state of the toolbar in the CommandGroup.

## Signature

```csharp
System.Int32 DockingState {get; set;}
```

## Return Value

Docking state of the toolbar as defined in swToolbarDockStatePosition_e

## Availability

SOLIDWORKS 2006 SP5, Revision Number 14

## See Also

- `ICommandGroup.SetToolbarVisibility`
- `ICommandGroup.HasToolbar`
- `ICommandGroup.ToolbarId`
