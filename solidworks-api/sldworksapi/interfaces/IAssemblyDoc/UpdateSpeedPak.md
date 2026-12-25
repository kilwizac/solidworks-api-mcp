---
type: method
interface: IAssemblyDoc
member: UpdateSpeedPak
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.UpdateSpeedPak

Updates out-of-date SpeedPak configurations for the selected subassemblies.

## Signature

```csharp
System.Boolean UpdateSpeedPak()
```

## Return Value

True if out-of-date SpeedPak configurations are updated for the selected subassemblies, false if not (see Remarks)

## Remarks

If no out-of-date SpeedPak configurations exist for the selected subassemblies, then this method returns false.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `IAssemblyDoc.CreateSpeedPak`
- `IAssemblyDoc.SetSpeedPakConfigurations`
- `IAssemblyDoc.SetSpeedPakToParent`
- `IAssemblyDoc.UseSpeedPak`
- `IComponent2.IsSpeedPak`
- `IConfiguration.UpdateSpeedPak`
