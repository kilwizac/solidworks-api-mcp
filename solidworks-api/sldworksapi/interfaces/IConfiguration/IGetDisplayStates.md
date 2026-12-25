---
type: method
interface: IConfiguration
member: IGetDisplayStates
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IConfiguration.IGetDisplayStates

Gets the names of the display states for this configuration.

## Signature

```csharp
System.String IGetDisplayStates(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of displays states for this configuration

## Return Value

- in-process, unmanaged C++: Pointer to an array of names of the display states for this configuration

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IConfiguration::GetDisplayStatesCount to determine the size of array for the output.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IConfiguration.ApplyDisplayState`
- `IConfiguration.CopyDisplayStateFromConfiguration`
- `IConfiguration.CreateDisplayState`
- `IConfiguration.DeleteDisplayState`
- `IConfiguration.GetDisplayStates`
- `IConfiguration.RenameDisplayState`
- `IConfigurationManager.LinkDisplayStatesToConfigurations`
