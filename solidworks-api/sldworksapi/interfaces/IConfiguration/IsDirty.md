---
type: method
interface: IConfiguration
member: IsDirty
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IConfiguration.IsDirty

Gets whether this configuration is dirty (i.e., needs to be updated).

## Signature

```csharp
System.Boolean IsDirty()
```

## Return Value

True if the configuration is dirty, false if not

## Remarks

If the configuration is dirty, then you can update its date by:
1. Activating the configuration.
2. Saving the document while the configuration is active.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Are the Assembly Configurations Loaded (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Are_the_Assembly_Configurations_Loaded_Example_CSharp.htm)
- [Are the Assembly Configurations Loaded (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Are_the_Assembly_Configurations_Loaded_Example_VBNET.htm)
- [Are the Assembly Configurations Loaded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Are_the_Assembly_Configurations_Loaded_Example_VB.htm)

## See Also

- `IConfiguration.NeedsRebuild`
- `IModelDoc2.GetSaveFlag`
- `IConfigurationManager.ActiveConfiguration`
