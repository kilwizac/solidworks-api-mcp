---
type: property
interface: IModelDocExtension
member: NeedsRebuild2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
readonly: true
---

# IModelDocExtension.NeedsRebuild2

Gets whether the model document needs to be rebuilt.

## Signature

```csharp
System.Int32 NeedsRebuild2 {get;}
```

## Return Value

Rebuild status of model document as defined in swModelRebuildStatus_e

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Move Freeze Bar (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_CSharp.htm)
- [Move Freeze Bar (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VBNET.htm)
- [Move Freeze Bar (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VB.htm)

## See Also

- `IModelDoc2.EditRebuild3`
- `IModelDoc2.ForceRebuild3`
- `IModelDoc2.Rebuild`
- `IConfiguration.AddRebuildSaveMark`
- `IConfiguration.NeedsRebuild`
- `IModelDocExtension.ShowPartRebuildIndicators`
- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.ForceRebuildAll`
