---
type: method
interface: IConfiguration
member: RenameDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IConfiguration.RenameDisplayState

Renames a display state of this configuration.

## Signature

```csharp
System.Boolean RenameDisplayState(System.String OldDisplayStateName, System.String NewDisplayStateName)
```

## Parameters

- `OldDisplayStateName` (System.String): Existing name of the display state
- `NewDisplayStateName` (System.String): New name for the display state

## Return Value

True if the display state is renamed, false if not

## Remarks

Use IConfiguration::GetDisplayStates or IConfiguration::IGetDisplayStates to get a list of the names of the existing display states for this configuration.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IConfiguration.ApplyDisplayState`
- `IConfiguration.DeleteDisplayState`
- `IConfiguration.CreateDisplayState`
- `IConfiguration.CopyDisplayStateFromConfiguration`
