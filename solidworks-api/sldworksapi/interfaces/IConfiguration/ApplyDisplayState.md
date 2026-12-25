---
type: method
interface: IConfiguration
member: ApplyDisplayState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IConfiguration.ApplyDisplayState

Applies the specified display state to this configuration.

## Signature

```csharp
System.Boolean ApplyDisplayState(System.String DisplayStateName)
```

## Parameters

- `DisplayStateName` (System.String): Name of the display state to apply to this configuration

## Return Value

True if the display state is applied, false if not

## Remarks

Use IConfiguration::GetDisplayStates or IConfiguration::IGetDisplayStates to get the names of the display states for this configuration.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IConfiguration.CreateDisplayState`
- `IConfiguration.DeleteDisplayState`
- `IConfiguration.GetDisplayStatesCount`
- `IConfiguration.RenameDisplayState`
- `IConfigurationManager.LinkDisplayStatesToConfigurations`
