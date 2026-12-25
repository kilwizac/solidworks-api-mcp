---
type: method
interface: IModelDocExtension
member: Rebuild
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, ui]
---

# IModelDocExtension.Rebuild

Rebuilds the model in assembly and drawing documents and returns the status of the rebuild.

## Signature

```csharp
System.Boolean Rebuild(System.Int32 Options)
```

## Parameters

- `Options` (System.Int32): Type of rebuild as defined in swRebuildOptions_e

## Return Value

True if the rebuild is successful, false if not

## Remarks

Use IModelDoc2::GetType to check the type of document.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Rebuild an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_an_Assembly_Example_VB.htm)
- [Rebuild an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_an_Assembly_Example_VBNET.htm)
- [Rebuild an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_an_Assembly_Example_CSharp.htm)

## See Also

- `IModelDoc2.EditRebuild3`
- `IModelDoc2.ForceRebuild3`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.ForceRebuildAll`
